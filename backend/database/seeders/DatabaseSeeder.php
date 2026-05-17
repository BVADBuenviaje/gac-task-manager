<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $adminRole = Role::firstOrCreate(['name' => 'admin']);
        $employeeRole = Role::firstOrCreate(['name' => 'employee']);

        $admin = User::firstOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Admin User',
                'password' => bcrypt('password'),
            ]
        );
        
        if (!$admin->hasRole('admin')) {
            $admin->assignRole($adminRole);
        }

        $employee = User::firstOrCreate(
            ['email' => 'employee@example.com'],
            [
                'name' => 'John Employee',
                'password' => bcrypt('password'),
            ]
        );
        
        if (!$employee->hasRole('employee')) {
            $employee->assignRole($employeeRole);
        }

        $this->call([
            EmployeeSeeder::class,
        ]);
    }
}