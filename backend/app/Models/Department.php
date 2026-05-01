<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Department extends Model
{
    protected $fillable = ['name', 'head_name'];

    /**
     * ERD: Departments → Service_Types (one-to-many)
     */
    public function serviceTypes()
    {
        return $this->hasMany(ServiceType::class, 'dept_id');
    }

    /**
     * ERD: Departments → Users (one-to-many)
     * Staff and department heads belong to a department.
     */
    public function users()
    {
        return $this->hasMany(User::class, 'dept_id');
    }
}
