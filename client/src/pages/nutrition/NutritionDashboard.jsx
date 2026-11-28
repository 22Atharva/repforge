import { useState, useEffect, useCallback } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import {
  Utensils, Droplets, Flame, TrendingUp, Target, ChevronLeft, ChevronRight,
  Plus, Apple, WheatOff, Drumstick, Zap, Droplet, CheckCircle, AlertTriangle,
  BarChart2, PieChart, Activity, Sun, Moon, Settings, Trash2, X, Minus, Search, RotateCcw, Loader2
} from 'lucide-react'
import { nutritionApi } from '../../services/nutritionApi'
import { useAuth } from '../../features/auth/hooks/useAuth'
import { motion, AnimatePresence } from 'framer-motion'

const MACRO_COLORS = {
  protein: '#3B82F6',
  carbs: '#F59E0B',
  fat: '#EF4444',
  fiber: '#10B981',
}

const MEALS = [
  { key: 'breakfast', label: 'Breakfast', icon: Sun, color: '#F59E0B' },
  { key: 'lunch', label: 'Lunch', icon: Sun, color: '#F97316' },
  { key: 'dinner', label: 'Dinner', icon: Moon, color: '#8B5CF6' },
  { key: 'snack', label: 'Snacks', icon: Apple, color: '#EC4899' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] } },
}

function ProgressRing({ value, max, color, size = 120, strokeWidth = 12, children }) {
  const percentage = max > 0 ? Math.min((value / max) * 100, 100) : 0
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percentage / 100) * circumference

  return (
    <motion.div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-border)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </motion.div>
  )
}

function MacroCard({ label, value, target, unit, color, icon }) {
  const percentage = target > 0 ? Math.min((value / target) * 100, 100) : 0
  const Icon = icon

  return (
    <motion.div
      className="card p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 rounded-lg" style={{ backgroundColor: `${color}15` }}>
          <Icon className="h-5 w-5" style={{ color }} />
        </div>
        <span className="text-sm font-medium text-text-muted">{label}</span>
      </div>
      <div className="mb-2">
        <span className="text-2xl font-bold text-text">{value.toFixed(1)}</span>
        <span className="text-sm text-text-muted ml-1">{unit}</span>
      </div>
      <div className="h-2 bg-bg-card rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
          style={{ backgroundColor: color }}
        />
      </div>
      <div className="flex justify-between text-xs text-text-dim mt-1">
        <span>0{unit}</span>
        <span>{target}{unit}</span>
      </div>
    </motion.div>
  )
}

function WaterTracker({ dailyTotal, target, onAddWater, onRemoveWater, entries = [], isLoading, isAdding, isRemoving }) {
  const percentage = target > 0 ? Math.min((dailyTotal / target) * 100, 100) : 0
  const liters = (dailyTotal / 1000).toFixed(1)
  const targetLiters = (target / 1000).toFixed(1)

  return (
    <motion.div
      className="card p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <motion.div
            className="p-2 rounded-lg"
            style={{ background: 'rgba(59, 130, 246, 0.12)' }}
            whileHover={{ scale: 1.1, rotate: 6 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <Droplets className="h-5 w-5" style={{ color: '#3B82F6' }} />
          </motion.div>
          <div>
            <h3 className="font-semibold text-text">Water Intake</h3>
            <p className="text-sm text-text-muted">{liters}L / {targetLiters}L</p>
          </div>
        </div>
        <span className="text-2xl font-bold text-text">{Math.round(percentage)}%</span>
      </div>

      <motion.div
        className="relative h-16 bg-bg-card rounded-full overflow-hidden mb-4"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <motion.div
          className="absolute inset-0 rounded-full transition-all duration-500"
          style={{ background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)' }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(percentage, 100)}%` }}
        />
        <div className="relative z-10 flex items-center justify-center h-full">
          <span className="text-lg font-bold text-text">{Math.round(percentage)}%</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {[100, 250, 500].map((amount) => (
          <motion.button
            key={amount}
            onClick={() => onAddWater(amount)}
            disabled={isAdding}
            className="py-2 px-3 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isAdding && amount === 100 ? <Loader2 className="h-4 w-4 animate-spin mx-auto" /> : `+${amount}ml`}
          </motion.button>
        ))}
      </div>

      {entries.length > 0 && (
        <motion.div
          className="border-t border-border pt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h4 className="text-sm font-medium text-text mb-2">Recent Entries</h4>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {entries.slice(-5).reverse().map((entry, idx) => (
              <motion.div
                key={idx}
                className="flex items-center justify-between p-2 bg-bg-card rounded-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <span className="text-sm text-text-muted">
                  {entry.amount}{entry.unit || 'ml'} • {format(new Date(entry.time), 'HH:mm')}
                </span>
                <motion.button
                  onClick={() => onRemoveWater(idx)}
                  disabled={isRemoving}
                  className="p-1 text-text-dim hover:text-error hover:bg-error/10 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.1, rotate: 6 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Remove water entry"
                >
                  {isRemoving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

function MealSection({ meal, dailyNutrition, onAddFood, onRemoveFood, onUpdateServings }) {
  const mealData = dailyNutrition?.meals?.find(m => m.name === meal.key) || { foods: [], totals: { calories: 0, protein: 0, carbs: 0, fat: 0 } }
  const Icon = meal.icon

  return (
    <motion.div
      className="card overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
    >
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            className="p-2 rounded-lg"
            style={{ backgroundColor: `${meal.color}15` }}
            whileHover={{ scale: 1.1, rotate: 6 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <Icon className="h-5 w-5" style={{ color: meal.color }} />
          </motion.div>
          <div>
            <h4 className="font-semibold text-text capitalize">{meal.label}</h4>
            <p className="text-sm text-text-muted">{mealData.totals.calories} cal • {mealData.foods.length} items</p>
          </div>
        </div>
        <motion.button
          onClick={() => onAddFood(meal.key)}
          className="p-2 text-text-dim hover:text-text hover:bg-bg-card rounded-lg transition-colors"
          whileHover={{ scale: 1.1, rotate: 6 }}
          whileTap={{ scale: 0.9 }}
        >
          <Plus className="h-5 w-5" />
        </motion.button>
      </div>

      <div className="divide-y divide-border">
        {mealData.foods.length === 0 ? (
          <motion.div className="p-8 text-center text-text-dim">
            <p className="text-sm mb-2">No foods logged yet</p>
            <motion.button
              onClick={() => onAddFood(meal.key)}
              className="text-sm text-accent hover:text-accent-hover font-medium transition-colors"
              whileHover={{ scale: 1.02 }}
            >
              Add food
            </motion.button>
          </motion.div>
        ) : (
          mealData.foods.map((food, index) => (
            <motion.div
              key={`${food.foodId}-${index}`}
              className="p-4 flex items-center justify-between hover:bg-bg-card/50 transition-colors"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="flex-1 min-w-0">
                <p className="font-medium text-text truncate">{food.foodName}</p>
                <p className="text-sm text-text-muted">
                  {food.servings}x • {food.calories} cal • P:{food.protein}g C:{food.carbs}g F:{food.fat}g
                </p>
              </div>
              <div className="flex items-center gap-2">
                <motion.div
                  className="flex items-center border border-border rounded-lg overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.button
                    onClick={(e) => { e.stopPropagation(); onUpdateServings(meal.key, index, Math.max(0.5, food.servings - 0.5)); }}
                    className="px-2 py-1 text-text-dim hover:bg-bg-card/50"
                    whileTap={{ scale: 0.95 }}
                    aria-label="Decrease servings"
                  >
                    <Minus className="h-4 w-4" />
                  </motion.button>
                  <span className="px-3 py-1 text-sm font-medium text-text min-w-[3rem] text-center">
                    {food.servings}
                  </span>
                  <motion.button
                    onClick={(e) => { e.stopPropagation(); onUpdateServings(meal.key, index, food.servings + 0.5); }}
                    className="px-2 py-1 text-text-dim hover:bg-bg-card/50"
                    whileTap={{ scale: 0.95 }}
                    aria-label="Increase servings"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.button>
                </motion.div>
                <motion.button
                  onClick={() => onRemoveFood(meal.key, index)}
                  className="p-1 text-text-dim hover:text-error hover:bg-error/10 rounded transition-colors"
                  whileHover={{ scale: 1.1, rotate: 6 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Trash2 className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  )
}

function FoodSearchModal({ isOpen, onClose, onSelect, mealKey, searchQuery, setSearchQuery }) {
  if (!isOpen) return null

  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery)
  const [selectedServings, setSelectedServings] = useState(1)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(searchQuery), 300)
    return () => clearTimeout(timer)
  }, [searchQuery])

  const { data: foods, isLoading } = useQuery({
    queryKey: ['foods', 'search', debouncedQuery],
    queryFn: () => nutritionApi.listFoods({ search: debouncedQuery, limit: 20 }),
    enabled: isOpen && debouncedQuery.length >= 2,
  })

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      style={{ background: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(8px)' }}
    >
      <motion.div
        className="bg-bg-card rounded-2xl shadow-xl max-w-[440px] w-full max-h-[80vh] overflow-hidden"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        onClick={e => e.stopPropagation()}
      >
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h2 className="text-lg font-medium" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
            Add Food to {mealKey.charAt(0).toUpperCase() + mealKey.slice(1)}
          </h2>
          <motion.button
            onClick={onClose}
            className="p-2 rounded-xl text-text-dim hover:text-text hover:bg-bg-card transition-colors"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </motion.button>
        </div>

        <div className="p-4 border-b border-border">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search foods... (min 2 chars)"
            className="input w-full"
            autoFocus
          />
        </div>

        <div className="max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="p-8 text-center text-text-muted">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" style={{ color: 'var(--color-accent)' }} />
              Searching...
            </div>
          ) : foods?.foods?.length ? (
            <div className="divide-y divide-border">
              {foods.foods.map((food) => (
                <motion.button
                  key={food._id}
                  onClick={() => { onSelect(food, selectedServings); onClose(); }}
                  className="w-full p-4 text-left hover:bg-bg-card/50 transition-colors flex items-center justify-between"
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div>
                    <p className="font-medium text-text">{food.name}</p>
                    <p className="text-sm text-text-muted">
                      {food.caloriesPerServing} cal / {food.servingSize}{food.servingUnit} • P:{food.proteinPerServing}g C:{food.carbsPerServing}g F:{food.fatPerServing}g
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.div
                      className="flex items-center border border-border rounded-lg overflow-hidden"
                      whileHover={{ scale: 1.02 }}
                    >
                      <motion.button
                        onClick={(e) => { e.stopPropagation(); setSelectedServings(Math.max(1, selectedServings - 0.5)); }}
                        className="px-2 py-1 text-text-dim hover:bg-bg-card/50"
                        whileTap={{ scale: 0.95 }}
                        aria-label="Decrease servings"
                      >
                        <Minus className="h-4 w-4" />
                      </motion.button>
                      <span className="px-3 py-1 text-sm font-medium text-text min-w-[3rem] text-center">
                        {selectedServings}
                      </span>
                      <motion.button
                        onClick={(e) => { e.stopPropagation(); setSelectedServings(selectedServings + 0.5); }}
                        className="px-2 py-1 text-text-dim hover:bg-bg-card/50"
                        whileTap={{ scale: 0.95 }}
                        aria-label="Increase servings"
                      >
                        <Plus className="h-4 w-4" />
                      </motion.button>
                    </motion.div>
                    <span className="text-accent font-medium">Add</span>
                  </div>
                </motion.button>
              ))}
            </div>
          ) : debouncedQuery.length >= 2 ? (
            <div className="p-8 text-center text-text-muted">No foods found</div>
          ) : (
            <div className="p-8 text-center text-text-muted">Type at least 2 characters to search</div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function MacroProgressSection({ dailyNutrition, targets }) {
  const totals = dailyNutrition?.dailyTotals || { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }

  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } }}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="lg:col-span-2 card p-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-text">Calories</h3>
          <span className="text-sm text-text-muted">Target: {targets?.calories || 2000}</span>
        </div>
        <ProgressRing
          value={totals.calories}
          max={targets?.calories || 2000}
          color="#EF4444"
          size={140}
          strokeWidth={14}
        >
          <div className="text-center">
            <p className="text-3xl font-bold text-text">{Math.round(totals.calories)}</p>
            <p className="text-sm text-text-muted">kcal</p>
          </div>
        </ProgressRing>
      </motion.div>

      <MacroCard label="Protein" value={totals.protein} target={targets?.protein || 150} unit="g" color={MACRO_COLORS.protein} icon={Drumstick} />
      <MacroCard label="Carbs" value={totals.carbs} target={targets?.carbs || 200} unit="g" color={MACRO_COLORS.carbs} icon={WheatOff} />
      <MacroCard label="Fat" value={totals.fat} target={targets?.fat || 70} unit="g" color={MACRO_COLORS.fat} icon={Zap} />
    </motion.div>
  )
}

export default function NutritionDashboard() {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [searchQuery, setSearchQuery] = useState('')
  const [foodSearchOpen, setFoodSearchOpen] = useState(false)
  const [selectedMeal, setSelectedMeal] = useState(null)

  const dateStr = format(selectedDate, 'yyyy-MM-dd')

  const { data: dailyNutrition, isLoading: nutritionLoading, refetch: refetchNutrition } = useQuery({
    queryKey: ['dailyNutrition', dateStr],
    queryFn: () => nutritionApi.getDailyNutrition(dateStr),
  })

  const { data: waterIntake, isLoading: waterLoading, refetch: refetchWater } = useQuery({
    queryKey: ['waterIntake', dateStr],
    queryFn: () => nutritionApi.getWaterIntake(dateStr),
  })

  const addFoodMutation = useMutation({
    mutationFn: ({ mealName, foodId, servings }) => nutritionApi.addFoodToMeal({ date: dateStr, mealName, foodId, servings }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dailyNutrition', dateStr] })
    },
  })

  const removeFoodMutation = useMutation({
    mutationFn: ({ mealName, foodIndex }) => nutritionApi.removeFoodFromMeal({ date: dateStr, mealName, foodIndex }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dailyNutrition', dateStr] })
    },
  })

  const updateServingsMutation = useMutation({
    mutationFn: ({ mealName, foodIndex, servings }) => nutritionApi.updateFoodServings({ date: dateStr, mealName, foodIndex, servings }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dailyNutrition', dateStr] })
    },
  })

  const addWaterMutation = useMutation({
    mutationFn: (amount) => nutritionApi.addWaterEntry({ date: dateStr, amount, unit: 'ml' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['waterIntake', dateStr] })
    },
    onError: (error) => {
      console.error('Failed to add water:', error)
    },
  })

  const removeWaterMutation = useMutation({
    mutationFn: (entryIndex) => nutritionApi.removeWaterEntry({ date: dateStr, entryIndex }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['waterIntake', dateStr] })
    },
    onError: (error) => {
      console.error('Failed to remove water:', error)
    },
  })

  const upsertNutritionMutation = useMutation({
    mutationFn: (data) => nutritionApi.upsertDailyNutrition({ ...data, date: dateStr }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dailyNutrition', dateStr] })
    },
  })

  const upsertWaterMutation = useMutation({
    mutationFn: (data) => nutritionApi.upsertWaterIntake({ ...data, date: dateStr }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['waterIntake', dateStr] })
    },
  })

  useEffect(() => {
    if (!dailyNutrition?.dailyTotals && !nutritionLoading) {
      upsertNutritionMutation.mutate({ meals: [], targets: { calories: 2000, protein: 150, carbs: 200, fat: 70 } })
    }
    if (waterIntake?.dailyTotal === undefined && !waterLoading) {
      upsertWaterMutation.mutate({ entries: [], target: 2500 })
    }
  }, [dailyNutrition, waterIntake, nutritionLoading, waterLoading])

  const handleAddFood = useCallback((mealKey, food, servings = 1) => {
    addFoodMutation.mutate({ mealName: mealKey, foodId: food._id, servings })
  }, [addFoodMutation])

  const handleRemoveFood = useCallback((mealKey, index) => {
    removeFoodMutation.mutate({ mealName: mealKey, foodIndex: index })
  }, [removeFoodMutation])

  const handleUpdateServings = useCallback((mealKey, index, servings) => {
    updateServingsMutation.mutate({ mealName: mealKey, foodIndex: index, servings })
  }, [updateServingsMutation])

  const handleAddWater = useCallback((amount) => {
    addWaterMutation.mutate(amount)
  }, [addWaterMutation])

  const handleRemoveWater = useCallback((entryIndex) => {
    removeWaterMutation.mutate(entryIndex)
  }, [removeWaterMutation])

  const targets = dailyNutrition?.targets || { calories: 2000, protein: 150, carbs: 200, fat: 70 }

  const isAddingWater = addWaterMutation.isPending
  const isRemovingWater = removeWaterMutation.isPending

  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header with date picker */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        variants={itemVariants}
      >
        <div>
          <h1 className="text-2xl font-medium" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
            Nutrition Tracker
          </h1>
          <p className="text-text-muted mt-1">Track your calories, macros, and water intake</p>
        </div>
        <motion.div className="flex items-center gap-4" variants={itemVariants}>
          <motion.button
            onClick={() => setSelectedDate(d => new Date(d.setDate(d.getDate() - 1)))}
            className="p-2 rounded-xl text-text-dim hover:text-text hover:bg-bg-card transition-colors"
            whileHover={{ scale: 1.1, rotate: -6 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="h-5 w-5" />
          </motion.button>
          <span className="text-lg font-medium text-text min-w-[150px] text-center">
            {format(selectedDate, 'EEEE, MMMM d, yyyy')}
          </span>
          <motion.button
            onClick={() => setSelectedDate(d => new Date(d.setDate(d.getDate() + 1)))}
            disabled={format(selectedDate, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')}
            className="p-2 rounded-xl text-text-dim hover:text-text hover:bg-bg-card transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.1, rotate: 6 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="h-5 w-5" />
          </motion.button>
          <motion.button
            onClick={() => setSelectedDate(new Date())}
            className="px-4 py-2 text-sm font-medium text-accent bg-accent-light rounded-xl hover:bg-accent/20 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Today
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Macro Progress Rings */}
      <MacroProgressSection dailyNutrition={dailyNutrition} targets={targets} />

      {/* Water Tracker */}
      <motion.div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <motion.div className="lg:col-span-1" variants={itemVariants}>
          <WaterTracker
            dailyTotal={waterIntake?.dailyTotal || 0}
            target={waterIntake?.target || 2500}
            onAddWater={handleAddWater}
            onRemoveWater={handleRemoveWater}
            entries={waterIntake?.entries || []}
            isLoading={waterLoading}
            isAdding={isAddingWater}
            isRemoving={isRemovingWater}
          />
        </motion.div>

        <motion.div className="lg:col-span-2 space-y-4" variants={itemVariants}>
          {/* Meals */}
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MEALS.map((meal) => (
              <MealSection
                key={meal.key}
                meal={meal}
                dailyNutrition={dailyNutrition}
                onAddFood={(mealKey) => { setSelectedMeal(mealKey); setFoodSearchOpen(true); }}
                onRemoveFood={handleRemoveFood}
                onUpdateServings={handleUpdateServings}
              />
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Food Search Modal */}
      <AnimatePresence>
        <FoodSearchModal
          isOpen={foodSearchOpen}
          onClose={() => { setFoodSearchOpen(false); setSearchQuery(''); setSelectedMeal(null); }}
          onSelect={(food, servings) => handleAddFood(selectedMeal, food, servings)}
          mealKey={selectedMeal || ''}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      </AnimatePresence>
    </motion.div>
  )
}