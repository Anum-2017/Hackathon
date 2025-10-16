import { LiveClimateDashboard } from '@/components/features/live-climate-dashboard';
import { DisasterPredictionPanel } from '@/components/features/disaster-prediction-panel';
import { GeoBasedAlerts } from '@/components/features/geo-based-alerts';
import { AIChatAssistant } from '@/components/features/ai-chat-assistant';

export default function Home() {
  return (
    <>
      <div className="container max-w-screen-2xl">
        <section className="mx-auto flex max-w-[980px] flex-col items-center gap-2 py-8 md:py-12 md:pb-8 lg:py-24 lg:pb-20">
            <h1 className="text-center text-3xl font-bold leading-tight tracking-tighter sm:text-4xl md:text-5xl lg:leading-[1.1] font-headline">
              Climate Guardian Pakistan
            </h1>
            <span className="max-w-[750px] text-center text-lg text-muted-foreground sm:text-xl">
              AI that safeguards tomorrow, today. Empowering communities with real-time climate intelligence and actionable awareness.
            </span>
        </section>
        
        <section className="flex flex-col gap-8 pb-8 md:pb-12">
            <LiveClimateDashboard />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <DisasterPredictionPanel />
              </div>
              <div className="lg:col-span-1">
                <GeoBasedAlerts />
              </div>
            </div>
        </section>
      </div>
      <AIChatAssistant />
    </>
  );
}
