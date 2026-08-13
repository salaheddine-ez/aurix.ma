"use client";

import { useRef, useState } from "react";
import type { Dictionary } from "@/dictionaries/types";
import { CheckIcon, HardDriveIcon, PlusIcon } from "@/components/icons";

export function StoragePanel({ dict }: { dict: Dictionary }) {
  const { storage } = dict.portal;
  const [destinations, setDestinations] = useState(storage.destinations);
  const [added, setAdded] = useState(false);
  const [value, setValue] = useState("");
  const timerRef = useRef<number | null>(null);

  const add = () => {
    const name = value.trim();
    if (!name) return;
    setDestinations((current) => [
      ...current,
      { name, kind: storage.addLabel, percent: 4 },
    ]);
    setValue("");
    setAdded(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-5">
      <div className="rounded-3xl border border-ink-200/80 bg-white p-6 shadow-xl shadow-ink-950/5 sm:p-8 lg:col-span-3">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink-950 text-white">
            <HardDriveIcon className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-semibold text-ink-950">
              {storage.destinationsTitle}
            </h2>
            <p className="mt-0.5 text-sm text-ink-500">
              {storage.destinationsIntro}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {destinations.map((destination) => (
            <div
              key={`${destination.name}-${destination.percent}`}
              className="group rounded-2xl border border-ink-100 bg-white p-4 transition-all duration-300 hover:border-ink-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2.5 font-medium text-ink-950">
                  <HardDriveIcon className="h-4 w-4 shrink-0 text-ink-400 transition-colors group-hover:text-ink-950" />
                  {destination.name}
                </span>
                <span className="shrink-0 rounded-full border border-ink-100 bg-ink-50 px-2.5 py-0.5 text-xs font-medium text-ink-500">
                  {destination.kind}
                </span>
              </div>
              <div
                className="mt-3 h-2 overflow-hidden rounded-full bg-ink-100"
                role="progressbar"
                aria-valuenow={destination.percent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-ink-950 transition-all duration-700"
                  style={{ width: `${destination.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-ink-400">{storage.storageNote}</p>
      </div>

      <div className="lg:col-span-2">
        <div className="rounded-3xl border border-ink-200/80 bg-white p-6 shadow-xl shadow-ink-950/5 sm:p-8">
          <h2 className="text-base font-semibold text-ink-950">
            {storage.addTitle}
          </h2>
          <div className="mt-4">
            <label
              htmlFor="storage-add"
              className="mb-1.5 block text-sm font-medium text-ink-700"
            >
              {storage.addLabel}
            </label>
            <input
              id="storage-add"
              type="text"
              dir="auto"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder={storage.addPlaceholder}
              className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-950 outline-none transition-colors placeholder:text-ink-400 focus:border-ink-950 focus:ring-2 focus:ring-ink-950/20"
            />
            <button
              type="button"
              onClick={add}
              disabled={!value.trim()}
              className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink-950 px-5 text-sm font-semibold text-white shadow-lg shadow-ink-950/25 transition-all hover:bg-ink-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {added ? (
                <>
                  <CheckIcon className="h-4 w-4" />
                  {storage.added}
                </>
              ) : (
                <>
                  <PlusIcon className="h-4 w-4" />
                  {storage.addButton}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}