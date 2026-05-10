<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Alumni extends Model
{
    protected $table = 'alumni';
    protected $primaryKey = 'alumni_id';

    protected $fillable = [
        'user_id',
        'tahun_lulus',
        'Career_now',
        'detail_career',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id', 'user_id');
    }

    public function jobs(): HasMany
    {
        return $this->hasMany(CareerJob::class, 'alumni_id', 'alumni_id');
    }

    public function studies(): HasMany
    {
        return $this->hasMany(CareerStudy::class, 'alumni_id', 'alumni_id');
    }

    public function trainings(): HasMany
    {
        return $this->hasMany(CareerTraining::class, 'alumni_id', 'alumni_id');
    }

    public function internships(): HasMany
    {
        return $this->hasMany(CareerInternship::class, 'alumni_id', 'alumni_id');
    }

    public function surveyUploads(): HasMany
    {
        return $this->hasMany(UploadSurvey::class, 'alumni_id', 'alumni_id');
    }
}
