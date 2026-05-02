<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ServiceType;
use App\Models\ServiceRequest;
use App\Models\RequirementDocument;
use App\Models\PaymentRecord;
use App\Models\User;
use App\Models\Department;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class ServiceController extends Controller
{
    public function services()
    {
        return response()->json(ServiceType::with('department')->get());
    }

    public function departments()
    {
        return response()->json(Department::all());
    }

    public function submitRequest(Request $request)
    {
        $request->validate([
            'service_type_id' => 'required|exists:service_types,id',
            'data' => 'nullable|array',
        ]);

        // Automated Assessment & Inter-Agency Verification Mock (FR-07, FR-09)
        // If data contains a TIN or Business Name, we "verify" it here.
        if (isset($request->data['tin'])) {
            $tin = $request->data['tin'];
            if (strlen($tin) < 9) {
                return response()->json([
                    'success' => false,
                    'message' => 'Automated Assessment Failed: Invalid TIN format from BIR Database.'
                ], 400);
            }
        }

        $serviceRequest = ServiceRequest::create([
            'id' => 'SR-' . now()->timestamp . rand(100, 999),
            'user_id' => $request->user()->id,
            'service_type_id' => $request->service_type_id,
            'status' => 'Pending',
            'tracking_code' => Str::random(10),
            'data' => $request->data,
        ]);

        return response()->json([
            'success' => true,
            'request' => $serviceRequest->load('serviceType.department'),
        ]);
    }

    public function myRequests(Request $request)
    {
        $requests = ServiceRequest::with('serviceType.department', 'payment')
            ->where('user_id', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($requests);
    }

    public function adminRequests(Request $request)
    {
        $user = $request->user();
        
        $query = ServiceRequest::with('serviceType.department', 'user', 'documents', 'payment');

        if ($user->role === 'staff' || $user->role === 'head') {
            $query->whereHas('serviceType', function($q) use ($user) {
                $q->where('dept_id', $user->dept_id);
            });
        }

        $requests = $query->orderBy('created_at', 'desc')->get();

        return response()->json($requests);
    }

    public function updateRequestStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|string',
        ]);

        $serviceRequest = ServiceRequest::findOrFail($id);
        $serviceRequest->status = $request->status;
        $serviceRequest->processed_by = $request->user()->id;
        $serviceRequest->save();

        return response()->json([
            'success' => true,
            'request' => $serviceRequest->load('serviceType.department', 'user'),
        ]);
    }

    public function uploadDocument(Request $request, $id)
    {
        $request->validate([
            'document' => 'required|file|max:10240', // max 10MB
            'label' => 'required|string',
        ]);

        $serviceRequest = ServiceRequest::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        $path = $request->file('document')->store('documents', 'public');

        $doc = RequirementDocument::create([
            'service_request_id' => $serviceRequest->id,
            'file_label' => $request->label,
            's3_cloud_path' => $path,
            'is_verified' => false,
        ]);

        return response()->json([
            'success' => true,
            'document' => $doc,
            'message' => 'Document uploaded successfully',
        ]);
    }

    /**
     * ERD: Payment_Records table
     * Creates a payment record linked to a service request.
     */
    public function createPayment(Request $request, $id)
    {
        $request->validate([
            'amount_paid' => 'required|numeric',
            'payment_method' => 'required|string',
        ]);

        $serviceRequest = ServiceRequest::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        // Prevent duplicate payments
        if ($serviceRequest->payment) {
            return response()->json([
                'success' => false,
                'message' => 'Payment already exists for this request.',
            ], 409);
        }

        $payment = PaymentRecord::create([
            'service_request_id' => $serviceRequest->id,
            'amount_paid' => $request->amount_paid,
            'payment_method' => $request->payment_method,
            'reference_number' => 'PAY-' . strtoupper(Str::random(12)),
        ]);

        return response()->json([
            'success' => true,
            'payment' => $payment,
            'message' => 'Payment recorded successfully',
        ]);
    }

    /**
     * USE CASE: Cancel Request (Citizen)
     * Citizens can cancel their own pending requests.
     */
    public function cancelRequest(Request $request, $id)
    {
        $serviceRequest = ServiceRequest::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        if (!in_array($serviceRequest->status, ['Pending', 'Incomplete'])) {
            return response()->json([
                'success' => false,
                'message' => 'Only pending or incomplete requests can be cancelled.',
            ], 400);
        }

        $serviceRequest->status = 'Cancelled';
        $serviceRequest->save();

        return response()->json([
            'success' => true,
            'request' => $serviceRequest->load('serviceType.department'),
            'message' => 'Request cancelled successfully.',
        ]);
    }

    public function verifyDocument(Request $request, $docId)
    {
        $request->validate([
            'is_verified' => 'required|boolean',
            'is_rejected' => 'required|boolean',
            'rejection_reason' => 'nullable|string',
        ]);

        $doc = RequirementDocument::findOrFail($docId);
        
        $doc->is_verified = $request->is_verified;
        $doc->is_rejected = $request->is_rejected;
        $doc->rejection_reason = $request->rejection_reason;

        $doc->save();

        return response()->json([
            'success' => true,
            'document' => $doc,
            'message' => 'Document status updated successfully.',
        ]);
    }

    /**
     * USE CASE: Generate Fee Assessment (Frontline Staff)
     * Returns the fee breakdown for a given service request.
     */
    public function feeAssessment($id)
    {
        $serviceRequest = ServiceRequest::with('serviceType', 'payment')->findOrFail($id);
        $serviceFee = $serviceRequest->serviceType->fee;
        $processingFee = 25.00;

        return response()->json([
            'success' => true,
            'assessment' => [
                'service_name' => $serviceRequest->serviceType->name,
                'service_fee' => $serviceFee,
                'processing_fee' => $processingFee,
                'total' => $serviceFee + $processingFee,
                'is_paid' => $serviceRequest->payment !== null,
                'payment' => $serviceRequest->payment,
            ],
        ]);
    }

    /**
     * USE CASE: Monitor System (IT Admin)
     * Returns system-wide statistics for the admin dashboard.
     */
    public function systemStats()
    {
        return response()->json([
            'success' => true,
            'stats' => [
                'total_users' => User::count(),
                'total_citizens' => User::where('role', 'citizen')->count(),
                'total_staff' => User::whereIn('role', ['staff', 'head'])->count(),
                'total_requests' => ServiceRequest::count(),
                'pending_requests' => ServiceRequest::where('status', 'Pending')->count(),
                'verified_requests' => ServiceRequest::where('status', 'Verified')->count(),
                'approved_requests' => ServiceRequest::where('status', 'Approved')->count(),
                'rejected_requests' => ServiceRequest::where('status', 'Rejected')->count(),
                'incomplete_requests' => ServiceRequest::where('status', 'Incomplete')->count(),
                'cancelled_requests' => ServiceRequest::where('status', 'Cancelled')->count(),
                'total_payments' => PaymentRecord::count(),
                'total_revenue' => PaymentRecord::sum('amount_paid'),
                'total_documents' => RequirementDocument::count(),
                'verified_documents' => RequirementDocument::where('is_verified', true)->count(),
                'total_departments' => Department::count(),
                'total_services' => ServiceType::count(),
            ],
        ]);
    }

    /**
     * USE CASE: Manage Roles (IT Admin)
     * Admin can update a user's role.
     */
    public function updateUserRole(Request $request, $id)
    {
        $request->validate([
            'role' => 'required|in:citizen,staff,head,admin',
            'dept_id' => 'nullable|exists:departments,id',
        ]);

        $user = User::findOrFail($id);
        $user->role = $request->role;

        if (in_array($request->role, ['staff', 'head'])) {
            $user->dept_id = $request->dept_id;
        } else {
            $user->dept_id = null;
        }

        $user->save();

        return response()->json([
            'success' => true,
            'user' => $user,
            'message' => 'User role updated successfully.',
        ]);
    }

    /**
     * USE CASE: Maintain Database (IT Admin)
     * Returns all users for admin management.
     */
    public function allUsers()
    {
        return response()->json(
            User::with('department')->orderBy('created_at', 'desc')->get()
        );
    }
}

