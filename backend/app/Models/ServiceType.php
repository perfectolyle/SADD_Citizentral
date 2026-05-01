<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ServiceType extends Model
{
    protected $fillable = ['dept_id', 'name', 'fee'];

    public function department()
    {
        return $this->belongsTo(Department::class, 'dept_id');
    }
}
