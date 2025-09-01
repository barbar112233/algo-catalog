import { motion } from "motion/react"
import { Filter } from "lucide-react"
import { SidebarLink, useSidebar } from "@zohan/ui/components/sidebar"
import { t } from "../lib/i18n"
import { trpc } from "../trpc/client"
import { useQuery } from "@tanstack/react-query"

interface SidebarContentProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export const SidebarContent = ({ 
  selectedCategory, 
  setSelectedCategory 
}: SidebarContentProps) => {
  const { open } = useSidebar();
  
  // Fetch categories using tRPC
  const { data, isLoading: categoriesLoading } = useQuery(trpc.cars.getCategories.queryOptions());
  const categories = data ?? [];
  
  return (
    <div className="h-full flex flex-col justify-between py-8">
      <div className="text-center">
        <motion.div
          animate={{
            opacity: open ? 0 : 1,
            display: open ? "none" : "block"
          }}
          className="mb-8"
        >
          <Filter className="h-6 w-6 mx-auto text-neutral-600" />
        </motion.div>
        <motion.h3 
          animate={{
            opacity: open ? 1 : 0,
            display: open ? "block" : "none"
          }}
          className="text-lg font-semibold text-neutral-800 dark:text-neutral-200 mb-8"
        >
          {t('categories')}
        </motion.h3>
      </div>
      <div className="flex-1 flex flex-col justify-center space-y-6">
        {categoriesLoading ? (
          <div className="text-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-2 text-xs text-gray-600">Loading categories...</p>
          </div>
        ) : (
          categories.map((category: any) => (
            <SidebarLink 
              key={category.id}
              link={{
                href: "#",
                label: category.name,
                icon: <div className="h-2 w-2 rounded-full bg-current"></div>
              }}
              className={`cursor-pointer ${selectedCategory === category.id ? "text-blue-600" : ""}`}
              onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                e.preventDefault();
                setSelectedCategory(category.id);
              }}
            />
          ))
        )}
      </div>
      <div className="text-center text-xs text-neutral-500">
        <p>{t('companyName')}</p>
      </div>
    </div>
  );
};
