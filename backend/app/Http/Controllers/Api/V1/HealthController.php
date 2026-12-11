<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Redis;
use Throwable;

class HealthController extends Controller
{
    public function __invoke(): JsonResponse
    {
        $checks = [
            'database' => $this->probe('database', fn () => DB::select('select 1')),
            'redis' => $this->probe('redis', fn () => Redis::connection()->ping()),
        ];

        $healthy = ! in_array('fail', $checks, true);

        return response()->json([
            'status' => $healthy ? 'ok' : 'fail',
            'checks' => $checks,
        ], $healthy ? 200 : 503);
    }

    private function probe(string $name, callable $check): string
    {
        try {
            $check();

            return 'ok';
        } catch (Throwable $e) {
            // Details go to the log, never to this public response
            Log::warning("Health check failed: {$name}", ['error' => $e->getMessage()]);

            return 'fail';
        }
    }
}