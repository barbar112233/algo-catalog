"use client"

import { useState, useMemo } from "react"
import { Search, Car, X } from "lucide-react"
import { Input } from "@zohan/ui/components/input"
import { Button } from "@zohan/ui/components/button"
import { createFileRoute } from '@tanstack/react-router'
import { HoverEffect } from "@zohan/ui/components/card-hover-effect"
import { Sidebar, SidebarBody } from "@zohan/ui/components/sidebar"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@zohan/ui/components/drawer"
import { t, tCarName, tFuelType, tTransmissionType } from "../lib/i18n"
import { trpc } from '@/trpc/client';
import { SidebarContent } from "../components/sidebar-content"
import { CarListingsContent } from "../components/car-listings-content"
import { useQuery } from "@tanstack/react-query"

function CarDealershipPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [priceRange, setPriceRange] = useState([0, 150000])
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedCar, setSelectedCar] = useState<any>(null)
  const [showModal, setShowModal] = useState(false)

  const { data: carsData, isLoading: carsLoading, error: carsError } = useQuery(
    trpc.cars.getCarsByCategory.queryOptions(
      { category: selectedCategory },
      {
        enabled: !!selectedCategory,
        staleTime: 5 * 60 * 1000,
      }
    )
  );
  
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
              <div className="flex items-center space-x-3">
                <Car className="h-8 w-8 text-foreground" />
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
      <main className="px-4 py-8 bg-transparent">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">{t('availableVehicles')} ({filteredCars.length})</h2>
          <div className="text-sm text-muted-foreground">
            {t('showingResults', 'he', { filtered: filteredCars.length, total: cars.length })}
          </div>
        </div>

        {/* Car Grid */}
        <HoverEffect
          items={filteredCars.map((car: any) => ({
            title: tCarName(car.name),
            description: `${car.year} • ${car.mileage.toLocaleString()} ${t('miles')} • ${tTransmissionType(car.transmission)} • ${tFuelType(car.fuel)}`,
            link: "#",
            image: car.image,
            onClick: () => {
              setSelectedCar(car);
              setShowModal(true);
            }
          }))}
          className="gap-6"
        />
        
        {/* Drawer */}
        <Drawer open={showModal} onOpenChange={setShowModal}>
          <DrawerContent className="bg-white">
            <DrawerHeader className="border-b border-gray-200">
              <div className="flex justify-between items-center">
                <DrawerTitle className="text-2xl font-bold text-gray-900">
                  {t('listings', 'he', { carName: selectedCar ? tCarName(selectedCar.name) : '' })}
                </DrawerTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </DrawerHeader>
            
            {/* Car Image */}
            {selectedCar && (
              <div className="p-6 border-b border-gray-200">
                <div className="aspect-[16/9] overflow-hidden rounded-lg">
                  <img
                    src={selectedCar.image}
                    alt={selectedCar.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
            
            <div className="flex-1 overflow-hidden">
              <CarListingsContent carId={selectedCar?.id} />
            </div>
          </DrawerContent>
        </Drawer>

        {/* No Results */}
        {filteredCars.length === 0 && (
          <div className="text-center py-12">
            <Car className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">{t('noVehiclesFound')}</h3>
            <p className="text-muted-foreground">{t('tryAdjustingSearch')}</p>
          </div>
        )}
      </main>
        </div>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: CarDealershipPage,
});
