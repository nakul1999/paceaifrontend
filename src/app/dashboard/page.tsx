"use client";

import { useEffect, useState } from "react";
import {
  getACWR,
  getActivities,
  getTodayRecommendation,
  getWeather,
} from "@/services/api";
import ACWRChart from "@/components/charts/ACWRChart";
import WeeklyLoadChart from "@/components/charts/WeeklyLoadChart";
import Sidebar from "@/components/layout/Sidebar";

export default function DashboardPage() {
  const [weather, setWeather] = useState<any>(null);
  const [activities, setActivities] = useState<any>(null);
  const [acwr, setAcwr] = useState<any>(null);
  const [recommendation, setRecommendation] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const userId = localStorage.getItem("paceai_user_id");

        if (!userId) {
          console.error("No paceai_user_id found. Please connect Strava again.");
          setLoading(false);
          return;
        }

        const [
          weatherData,
          activityData,
          acwrData,
          recommendationData,
        ] = await Promise.all([
          getWeather(),
          getActivities(userId),
          getACWR(userId),
          getTodayRecommendation(userId),
        ]);

        setWeather(weatherData);
        setActivities(activityData);
        setAcwr(acwrData);
        setRecommendation(recommendationData);
      } catch (err) {
        console.error("Dashboard error:", err);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 p-10 text-white">
        Loading dashboard...
      </main>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 p-6">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-8 text-4xl font-bold">PaceAI Dashboard</h1>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl bg-slate-900 p-6">
              <h2 className="mb-4 text-lg font-semibold">Weather</h2>

              {weather ? (
                <>
                  <p className="text-3xl font-bold">
                    {weather.temperature_c}°C
                  </p>
                  <p className="mt-2 text-slate-300">
                    {weather.description}
                  </p>
                  <p className="mt-2 text-sm text-slate-400">
                    Wind: {weather.wind_speed_kmh} km/h
                  </p>
                </>
              ) : (
                <p className="text-slate-400">No weather data available.</p>
              )}
            </div>

            <div className="rounded-2xl bg-slate-900 p-6">
              <h2 className="mb-4 text-lg font-semibold">Current ACWR</h2>

              {acwr ? (
                <>
                  <p className="text-3xl font-bold">
                    {acwr.current_acwr?.toFixed(2) ?? "N/A"}
                  </p>
                  <p className="mt-2 text-slate-300">{acwr.status}</p>
                </>
              ) : (
                <p className="text-slate-400">No ACWR data available.</p>
              )}
            </div>

            <div className="rounded-2xl bg-slate-900 p-6 md:col-span-2">
              <h2 className="mb-4 text-lg font-semibold">
                Today’s Recommendation
              </h2>

              {recommendation ? (
                <>
                  <p className="text-2xl font-bold">
                    {recommendation.recommendation}
                  </p>
                  <p className="mt-2 text-slate-300">
                    {recommendation.recommended_duration}
                  </p>
                  <p className="mt-2 text-slate-400">
                    {recommendation.recommended_intensity}
                  </p>

                  <ul className="mt-4 list-disc pl-5 text-sm text-slate-300">
                    {recommendation.rationale?.map(
                      (item: string, idx: number) => (
                        <li key={idx}>{item}</li>
                      )
                    )}
                  </ul>
                </>
              ) : (
                <p className="text-slate-400">
                  No recommendation available.
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-slate-900 p-6">
            <h2 className="mb-6 text-2xl font-semibold">Recent Runs</h2>

            <div className="space-y-4">
              {activities?.activities?.length > 0 ? (
                activities.activities.map((run: any, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-xl border border-slate-800 p-4"
                  >
                    <div>
                      <p className="font-semibold">{run.name}</p>
                      <p className="text-sm text-slate-400">{run.date}</p>
                    </div>

                    <div className="text-right">
                      <p className="font-semibold">{run.distance_km} km</p>
                      <p className="text-sm text-slate-400">
                        {run.pace_min_per_km} min/km
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-slate-400">No recent runs found.</p>
              )}
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl bg-slate-900 p-6">
              <h2 className="mb-6 text-2xl font-semibold">ACWR Trend</h2>

              {acwr?.daily_data ? (
                <ACWRChart data={acwr.daily_data} />
              ) : (
                <p className="text-slate-400">No chart data available.</p>
              )}
            </div>

            <div className="rounded-2xl bg-slate-900 p-6">
              <h2 className="mb-6 text-2xl font-semibold">
                Weekly Training Load
              </h2>

              {acwr?.weekly_loads ? (
                <WeeklyLoadChart data={acwr.weekly_loads} />
              ) : (
                <p className="text-slate-400">No weekly load data available.</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}