import { StickyScroll } from "@zohan/ui/components/sticky-scroll-reveal"
import { t, tCarName, tCarDescription, tLocation } from "../lib/i18n"
import { trpc } from "../trpc/client"
import { useQuery } from "@tanstack/react-query";

interface CarListingsContentProps {
  carId?: number;
}

export function CarListingsContent({ carId }: CarListingsContentProps) {
  const { data, isLoading, error } = useQuery(
    trpc.cars.getModelsForCar.queryOptions(
      { carId: carId || 0 },
      { enabled: !!carId }
    )
  );
  const models = data ?? [];

  if (!carId) return null;
  
  if (isLoading) {
    return (
      <div className="p-6 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-2 text-sm text-gray-600">Loading models...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center">
        <p className="text-sm text-red-600">Error loading models: {error.message}</p>
      </div>
    );
  }

  return (
    <StickyScroll
      content={models.map((model: any, index: number) => ({
        title: tCarName(model.title),
        description: `${tCarDescription(model.description)} • ${model.mileage.toLocaleString()} ${t('miles')} • ${tLocation(model.location)}`,
        content: (
          <div className="p-6 text-gray-900">
            <h3 className="text-xl font-bold mb-2">{tCarName(model.title)}</h3>
            <p className="text-sm mb-4">{tCarDescription(model.description)}</p>
            <div className="space-y-2">
              <p className="text-lg font-semibold">${model.price.toLocaleString()}</p>
              <p className="text-sm">{model.mileage.toLocaleString()} {t('miles')}</p>
              <p className="text-sm">{tLocation(model.location)}</p>
            </div>
          </div>
        )
      }))}
    />
  );
}
