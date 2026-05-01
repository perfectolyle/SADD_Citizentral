<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RequirementDocument extends Model
{
    protected $fillable = [
        'service_request_id', 'file_label', 's3_cloud_path', 'is_verified'
    ];

    public function serviceRequest()
    {
        return $this->belongsTo(ServiceRequest::class, 'service_request_id');
    }
}
