<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $bplo = \App\Models\Department::create(['name' => 'Business Permit and Licensing Office', 'head_name' => 'John Bplo']);
        $health = \App\Models\Department::create(['name' => 'City Health Office', 'head_name' => 'Dr. Health']);
        $zoning = \App\Models\Department::create(['name' => 'Zoning Department', 'head_name' => 'Mr. Zoning']);
        $engineering = \App\Models\Department::create(['name' => 'City Engineering Office', 'head_name' => 'Engr. Build']);
        $treasurer = \App\Models\Department::create(['name' => 'City Treasurer Office', 'head_name' => 'Ms. Treasury']);
        $civilRegistry = \App\Models\Department::create(['name' => 'Local Civil Registry', 'head_name' => 'Mrs. Registry']);
        $police = \App\Models\Department::create(['name' => 'Police Department', 'head_name' => 'Chief Police']);
        $nbi = \App\Models\Department::create(['name' => 'National Bureau of Investigation', 'head_name' => 'Dir. NBI']);
        $dfa = \App\Models\Department::create(['name' => 'Department of Foreign Affairs', 'head_name' => 'Sec. DFA']);
        $immigration = \App\Models\Department::create(['name' => 'Bureau of Immigration', 'head_name' => 'Comm. BI']);

        \App\Models\ServiceType::create(['dept_id' => $bplo->id, 'name' => 'Business Permit', 'fee' => 1500.00]);
        
        // City Health Office - Demonstrating 1-to-Many Relationship
        \App\Models\ServiceType::create(['dept_id' => $health->id, 'name' => 'Health Certificate', 'fee' => 150.00]);
        \App\Models\ServiceType::create(['dept_id' => $health->id, 'name' => 'Sanitary Permit', 'fee' => 350.00]);
        \App\Models\ServiceType::create(['dept_id' => $health->id, 'name' => 'Medical Certificate', 'fee' => 100.00]);
        
        \App\Models\ServiceType::create(['dept_id' => $zoning->id, 'name' => 'Zoning Clearance', 'fee' => 500.00]);
        \App\Models\ServiceType::create(['dept_id' => $engineering->id, 'name' => 'Building Permit', 'fee' => 3000.00]);
        \App\Models\ServiceType::create(['dept_id' => $treasurer->id, 'name' => 'Real Property Tax (Amilyar)', 'fee' => 0.00]); // Fee varies
        \App\Models\ServiceType::create(['dept_id' => $civilRegistry->id, 'name' => 'Civil Registry Documents', 'fee' => 200.00]);
        \App\Models\ServiceType::create(['dept_id' => $police->id, 'name' => 'Police Clearance', 'fee' => 150.00]);
        \App\Models\ServiceType::create(['dept_id' => $nbi->id, 'name' => 'NBI Clearance', 'fee' => 155.00]);
        \App\Models\ServiceType::create(['dept_id' => $dfa->id, 'name' => 'Passport Registration', 'fee' => 1200.00]);
        \App\Models\ServiceType::create(['dept_id' => $immigration->id, 'name' => 'Visa Extension', 'fee' => 3000.00]);

        // Default Users based on AuthContext mock
        \App\Models\User::factory()->create([
            'name' => 'System Admin',
            'email' => 'admin@gov.ph',
            'password' => bcrypt('admin123'),
            'role' => 'admin',
        ]);
        \App\Models\User::factory()->create([
            'name' => 'Frontline Staff',
            'email' => 'staff@gov.ph',
            'password' => bcrypt('staff123'),
            'role' => 'staff',
            'dept_id' => $bplo->id,
        ]);
        \App\Models\User::factory()->create([
            'name' => 'Department Head',
            'email' => 'head@gov.ph',
            'password' => bcrypt('head123'),
            'role' => 'head',
            'dept_id' => $bplo->id,
        ]);
        \App\Models\User::factory()->create([
            'name' => 'Juan Dela Cruz',
            'email' => 'citizen@gov.ph',
            'password' => bcrypt('citizen123'),
            'role' => 'citizen',
            'philsys_id' => '1111-2222-3333-4444',
        ]);
    }
}
