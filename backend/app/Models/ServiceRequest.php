<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ServiceRequest extends Model
{
    // The primary key is a string 'id' (e.g. SR-1746082341123)
    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'id', 'user_id', 'service_type_id', 'status', 'tracking_code', 'processed_by', 'data'
    ];

    protected $casts = [
        'data' => 'array',
    ];

    /**
     * ERD: Service_Requests.user_id → Users.user_id
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * ERD: Service_Requests.service_id → Service_Types.service_id
     */
    public function serviceType()
    {
        return $this->belongsTo(ServiceType::class);
    }

    /**
     * ERD: Service_Requests → Requirement_Documents (one-to-many)
     */
    public function documents()
    {
        return $this->hasMany(RequirementDocument::class, 'service_request_id');
    }

    /**
     * ERD: Service_Requests → Payment_Records (one-to-one)
     */
    public function payment()
    {
        return $this->hasOne(PaymentRecord::class, 'service_request_id');
    }

    /**
     * ERD: Service_Requests.processed_by → Users.user_id
     * The staff member who reviewed/processed this request.
     */
    public function processedBy()
    {
        return $this->belongsTo(User::class, 'processed_by');
    }
}

