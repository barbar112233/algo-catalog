"use client"

import { useState, useMemo } from "react"
import { Search, Car } from "lucide-react"
import { Input } from "@zohan/ui/components/input"
import { Card } from "@zohan/ui/components/card"
import { Badge } from "@zohan/ui/components/badge"
import { createFileRoute } from '@tanstack/react-router'
import { Sidebar, SidebarBody } from "@zohan/ui/components/sidebar"
import { t, tCarName, tFuelType, tTransmissionType, tCarDescription, tLocation } from "../lib/i18n"
import { trpc } from '@/trpc/client';
import { SidebarContent } from "../components/sidebar-content"
import { useQuery } from "@tanstack/react-query"

function CarDealershipPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [priceRange] = useState([0, 150000])
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedCar, setSelectedCar] = useState<any>(null)
  const [isDissolving, setIsDissolving] = useState(false)

  const { data: carsData, isLoading: carsLoading, error: carsError } = useQuery(
    trpc.cars.getCarsByCategory.queryOptions(
      { category: selectedCategory },
      {
        enabled: !!selectedCategory,
        staleTime: 5 * 60 * 1000,
      }
    )
  );

  // Fetch models for the selected car
  const { data: modelsData, isLoading: modelsLoading, error: modelsError } = useQuery(
    trpc.cars.getModelsForCar.queryOptions(
      { carId: selectedCar?.id || 0 },
      { enabled: !!selectedCar?.id }
    )
  );
  const models = modelsData ?? [];
  
  // Ensure cars is always an array
  const cars = Array.isArray(carsData) ? carsData : [];

  const filteredCars = useMemo(() => {
    // Don't filter if still loading or if cars is not an array
    if (carsLoading || !Array.isArray(cars)) {
      console.warn('Cars is not ready for filtering:', { carsLoading, cars });
      return [];
    }
    
    return cars.filter((car: any) => {
      const matchesSearch =
        car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.fuel.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.transmission.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesPrice = car.price >= priceRange[0] && car.price <= priceRange[1]
      
      return matchesSearch && matchesPrice
    })
  }, [cars, searchTerm, priceRange, carsLoading])

  // Set first car as selected when data loads
  if (filteredCars.length > 0 && !selectedCar) {
    setSelectedCar(filteredCars[0]);
  }

  const handleCarSelect = (car: any) => {
    if (!selectedCar || car.id !== selectedCar.id) {
      setIsDissolving(true);
      setTimeout(() => {
        setSelectedCar(car);
        setIsDissolving(false);
      }, 200);
    }
  };

  if (carsLoading) {
    return (
      <div className="min-h-screen bg-transparent relative flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-lg">טוען רכבים...</p>
        </div>
      </div>
    );
  }

  if (carsError) {
    return (
      <div className="min-h-screen bg-transparent relative flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-red-600">Error loading cars: {carsError.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent relative" dir="rtl" lang="he">
    
      
      {/* Content Overlay */}
      <div className="relative  z-10 bg-transparent flex">
        <Sidebar>
          <SidebarBody>
            <SidebarContent selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
          </SidebarBody>
        </Sidebar>
        
        {/* Main Content Area */}
        <div className="flex-1">
          <header className="border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3 px-4">
                <h1 className="text-2xl font-bold text-foreground">{t('companyName')}</h1>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="text"
                  placeholder={t('searchPlaceholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-input border-border w-64"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-background p-6">
        <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
            <h1 className="text-3xl font-bold text-center text-balance">{t('availableVehicles')}</h1>
          <div className="text-sm text-muted-foreground">
            {t('showingResults', 'he', { filtered: filteredCars.length, total: cars.length })}
          </div>
        </div>

          {filteredCars.length === 0 ? (
            <div className="text-center py-12">
              <Car className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">{t('noVehiclesFound')}</h3>
              <p className="text-muted-foreground">{t('tryAdjustingSearch')}</p>
              </div>
          ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[70vh]">
              {/* Left Panel - Cars List */}
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">{t('browseCars')}</h3>
                <div className="h-[60vh] overflow-y-auto">
                  <div className="space-y-3 p-2">
                    {filteredCars.map((car) => (
                      <div
                        key={car.id}
                        onClick={() => handleCarSelect(car)}
                        className={`flex items-center gap-4 p-4 rounded-lg cursor-pointer transition-all duration-300 hover:shadow-md ${
                          selectedCar && selectedCar.id === car.id
                            ? "bg-primary/10 border-2 border-primary shadow-lg scale-[1.02]"
                            : "bg-muted/50 hover:bg-muted border-2 border-transparent hover:scale-[1.02]"
                        }`}
                      >
                        <img
                          src={car.image || "/placeholder.svg"}
                          alt={car.name}
                          className="w-16 h-16 object-cover rounded-md flex-shrink-0 transition-transform duration-200"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm mb-1 truncate">{tCarName(car.name)}</h4>
                          <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                            {car.year} • {car.mileage.toLocaleString()} {t('miles')} • {tTransmissionType(car.transmission)}
                          </p>
                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className="text-xs">
                              {tFuelType(car.fuel)}
                            </Badge>
                            <span className="font-bold text-primary text-sm">${car.price.toLocaleString()}</span>
                          </div>
                        </div>
                        {selectedCar && selectedCar.id === car.id && (
                          <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Right Panel - Car Listings */}
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">
                  {selectedCar ? `${t('listings', 'he', { carName: tCarName(selectedCar.name) })}` : t('selectCar')}
                </h3>
                <div className="h-[60vh] overflow-y-auto">
                  {!selectedCar ? (
                    <div className="text-center py-12">
                      <Car className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">{t('selectCarToViewListings')}</p>
                    </div>
                  ) : modelsLoading ? (
                    <div className="text-center py-12">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
                      <p className="mt-2 text-sm text-gray-600">Loading listings...</p>
                    </div>
                  ) : modelsError ? (
                    <div className="text-center py-12">
                      <p className="text-sm text-red-600">Error loading listings: {modelsError.message}</p>
                    </div>
                  ) : models.length === 0 ? (
                    <div className="text-center py-12">
                      <Car className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">{t('noListingsAvailable')}</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {models.map((model, index) => (
                        <div
                          key={`${model.title}-${model.mileage}-${index}`}
                          className={`p-4 rounded-lg border transition-all duration-300 ${
                            isDissolving ? "opacity-50" : "opacity-100"
                          }`}
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <div className="flex items-start gap-4 mb-4">
                            <div className="flex-1">
                              <Badge variant="secondary" className="mb-2">
                                {tLocation(model.location)}
                              </Badge>
                              <h4 className="text-lg font-bold mb-1">{tCarName(model.title)}</h4>
                              <p className="text-2xl font-bold text-primary">${model.price.toLocaleString()}</p>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            <div>
                              <h5 className="text-sm font-semibold mb-1">{t('description')}</h5>
                              <p className="text-sm text-muted-foreground">{tCarDescription(model.description)}</p>
                            </div>
                            
                            <div>
                              <h5 className="text-sm font-semibold mb-2">{t('details')}</h5>
                              <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                                  <span>{t('mileage')}: {model.mileage.toLocaleString()} {t('miles')}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                                  <span>{t('location')}: {tLocation(model.location)}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                                  <span>{t('price')}: ${model.price.toLocaleString()}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                                  <span>{t('model')}: {tCarName(model.title)}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            </div>
          )}
          </div>
      </main>
        </div>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: CarDealershipPage,
});
