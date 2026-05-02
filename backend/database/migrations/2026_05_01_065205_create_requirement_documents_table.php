<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('requirement_documents', function (Blueprint $table) {
            $table->id();
            $table->string('service_request_id');
            $table->foreign('service_request_id')->references('id')->on('service_requests')->cascadeOnDelete();
            $table->string('file_label');
            $table->string('s3_cloud_path');
            $table->boolean('is_verified')->default(false);
            $table->boolean('is_rejected')->default(false);
            $table->string('rejection_reason')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('requirement_documents');
    }
};
