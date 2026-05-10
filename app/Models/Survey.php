<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Survey extends Model
{
    protected $table = 'survey';
    protected $primaryKey = 'survey_id';

    protected $fillable = [
        'judul',
        'deskripsi',
        'file_path',
        'dibuat_oleh',
        'tanggal_mulai',
        'tanggal_berakhir',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_mulai' => 'date',
            'tanggal_berakhir' => 'date',
        ];
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'dibuat_oleh', 'user_id');
    }

    public function uploads(): HasMany
    {
        return $this->hasMany(UploadSurvey::class, 'survey_id', 'survey_id');
    }
}
