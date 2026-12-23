<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (Schema::getConnection()->getDriverName() !== 'sqlsrv') {
            return;
        }

        DB::statement('ALTER TABLE personagens ALTER COLUMN created_at datetime2(3) NULL');
        DB::statement('ALTER TABLE personagens ALTER COLUMN updated_at datetime2(3) NULL');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::getConnection()->getDriverName() !== 'sqlsrv') {
            return;
        }

        DB::statement('ALTER TABLE personagens ALTER COLUMN created_at datetime NULL');
        DB::statement('ALTER TABLE personagens ALTER COLUMN updated_at datetime NULL');
    }
};
