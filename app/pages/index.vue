<script setup lang="ts">
definePageMeta({
  title: 'Overview',
})

const selectedPeriod = shallowRef('Last 30 days')
const activeChartMetric = shallowRef<'revenue' | 'orders'>('revenue')
const colorMode = useColorMode()

const periods = ['Last 7 days', 'Last 30 days', 'Last 3 months', 'Last 12 months']

const performanceData = [
  { date: 'Jun 14', revenue: 620, orders: 48 },
  { date: 'Jun 17', revenue: 980, orders: 63 },
  { date: 'Jun 20', revenue: 850, orders: 58 },
  { date: 'Jun 23', revenue: 1420, orders: 82 },
  { date: 'Jun 26', revenue: 1280, orders: 76 },
  { date: 'Jun 29', revenue: 1960, orders: 104 },
  { date: 'Jul 2', revenue: 1810, orders: 97 },
  { date: 'Jul 5', revenue: 2650, orders: 126 },
  { date: 'Jul 8', revenue: 2470, orders: 119 },
  { date: 'Jul 10', revenue: 3280, orders: 153 },
  { date: 'Jul 12', revenue: 3070, orders: 146 },
  { date: 'Jul 13', revenue: 3650, orders: 168 },
]

const chartCategories = computed(() => ({
  [activeChartMetric.value]: {
    name: activeChartMetric.value === 'revenue' ? 'Revenue' : 'Orders',
    color: colorMode.value === 'dark' ? '#ffffff' : '#171717',
  },
}))

function chartXFormatter(index: number) {
  return performanceData[index]?.date ?? ''
}

function chartYFormatter(value: number) {
  return activeChartMetric.value === 'revenue' ? `$${Math.round(value / 1000)}k` : String(Math.round(value))
}

const metrics = [
  {
    label: 'Gross revenue',
    value: '$84,280',
    change: '12.5%',
    trend: 'up',
    description: 'vs. $74,915 last period',
    icon: 'i-lucide-circle-dollar-sign',
  },
  {
    label: 'Orders',
    value: '1,429',
    change: '8.2%',
    trend: 'up',
    description: 'vs. 1,320 last period',
    icon: 'i-lucide-shopping-bag',
  },
  {
    label: 'New customers',
    value: '892',
    change: '18.7%',
    trend: 'up',
    description: 'vs. 751 last period',
    icon: 'i-lucide-users',
  },
  {
    label: 'Conversion rate',
    value: '3.24%',
    change: '0.4%',
    trend: 'down',
    description: 'vs. 3.28% last period',
    icon: 'i-lucide-mouse-pointer-click',
  },
]

const orders = [
  {
    id: '#1048',
    customer: 'Olivia Martin',
    email: 'olivia@example.com',
    amount: '$240.00',
    status: 'Paid',
    date: '2 min ago',
    initials: 'OM',
  },
  {
    id: '#1047',
    customer: 'Jackson Lee',
    email: 'jackson@example.com',
    amount: '$126.50',
    status: 'Processing',
    date: '18 min ago',
    initials: 'JL',
  },
  {
    id: '#1046',
    customer: 'Sophia Brown',
    email: 'sophia@example.com',
    amount: '$84.00',
    status: 'Paid',
    date: '42 min ago',
    initials: 'SB',
  },
  {
    id: '#1045',
    customer: 'Noah Williams',
    email: 'noah@example.com',
    amount: '$312.00',
    status: 'Refunded',
    date: '1 hr ago',
    initials: 'NW',
  },
  {
    id: '#1044',
    customer: 'Emma Wilson',
    email: 'emma@example.com',
    amount: '$49.99',
    status: 'Paid',
    date: '2 hr ago',
    initials: 'EW',
  },
]

const orderColumns = [
  {
    accessorKey: 'customer',
    header: 'Customer',
  },
  {
    accessorKey: 'id',
    header: 'Order',
  },
  {
    accessorKey: 'status',
    header: 'Status',
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
    meta: {
      class: {
        th: 'text-right',
        td: 'text-right',
      },
    },
  },
  {
    accessorKey: 'date',
    header: 'Date',
    meta: {
      class: {
        th: 'text-right',
        td: 'text-right',
      },
    },
  },
]

const sources = [
  { label: 'Direct', value: '42.8%', visits: '24,892', width: '42.8%' },
  { label: 'Organic search', value: '28.4%', visits: '16,514', width: '28.4%' },
  { label: 'Social', value: '18.2%', visits: '10,581', width: '18.2%' },
  { label: 'Referral', value: '10.6%', visits: '6,163', width: '10.6%' },
]

const activity = [
  {
    title: 'New order placed',
    description: 'Olivia Martin placed order #1048',
    time: '2m',
    icon: 'i-lucide-shopping-bag',
  },
  {
    title: 'Product stock is low',
    description: 'Classic Tee has 4 items remaining',
    time: '23m',
    icon: 'i-lucide-package-open',
  },
  {
    title: 'Campaign completed',
    description: 'Summer sale reached 12,480 people',
    time: '1h',
    icon: 'i-lucide-megaphone',
  },
  {
    title: 'New customer joined',
    description: 'Emma Wilson created an account',
    time: '2h',
    icon: 'i-lucide-user-plus',
  },
]

function statusColor(status: string) {
  if (status === 'Paid')
    return 'success'
  if (status === 'Processing')
    return 'warning'

  return 'neutral'
}
</script>

<template>
  <div class="space-y-6">
    <section class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <div class="mb-1 flex items-center gap-2">
          <span class="size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/10" />
          <span class="text-xs font-medium text-muted">All systems operational</span>
        </div>
        <h1 class="text-2xl font-semibold tracking-tight text-highlighted sm:text-3xl">
          Good morning, Maya
        </h1>
        <p class="mt-1 text-sm text-muted">
          Here’s what’s happening with your store today.
        </p>
      </div>

      <div class="flex items-center gap-2">
        <USelect
          v-model="selectedPeriod"
          :items="periods"
          icon="i-lucide-calendar-days"
          class="w-40"
        />
        <UButton
          color="neutral"
          variant="outline"
          icon="i-lucide-download"
          label="Export"
          class="hidden sm:flex"
        />
      </div>
    </section>

    <MCardGroup layout="metrics">
      <MCard
        v-for="metric in metrics"
        :key="metric.label"
        class="group transition-colors hover:bg-elevated/50"
      >
        <div class="flex items-center justify-between gap-3">
          <span class="text-sm font-medium text-muted">{{ metric.label }}</span>
          <span class="flex size-8 items-center justify-center rounded-md border border-default bg-elevated/50 text-muted shadow-xs">
            <UIcon :name="metric.icon" class="size-4" />
          </span>
        </div>
        <div class="mt-4 flex items-baseline gap-2">
          <strong class="text-2xl font-semibold tracking-tight text-highlighted">
            {{ metric.value }}
          </strong>
          <span
            class="inline-flex items-center gap-0.5 text-xs font-medium"
            :class="metric.trend === 'up' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'"
          >
            <UIcon
              :name="metric.trend === 'up' ? 'i-lucide-arrow-up-right' : 'i-lucide-arrow-down-right'"
              class="size-3.5"
            />
            {{ metric.change }}
          </span>
        </div>
        <p class="mt-1.5 text-xs text-dimmed">
          {{ metric.description }}
        </p>
      </MCard>
    </MCardGroup>

    <section class="grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.7fr)]">
      <MCard
        title="Performance"
        description="Revenue and order volume over time"
      >
        <template #actions>
          <div class="flex rounded-lg border border-default bg-elevated/50 p-0.5">
            <button
              v-for="option in ['revenue', 'orders'] as const"
              :key="option"
              type="button"
              class="rounded-md px-3 py-1.5 text-xs font-medium capitalize transition"
              :class="activeChartMetric === option
                ? 'bg-default text-highlighted shadow-xs ring-1 ring-default'
                : 'text-muted hover:text-highlighted'"
              @click="activeChartMetric = option"
            >
              {{ option }}
            </button>
          </div>
        </template>

        <div class="flex items-end justify-between">
          <div>
            <p class="text-xs text-muted">
              {{ activeChartMetric === 'revenue' ? 'Total revenue' : 'Total orders' }}
            </p>
            <p class="mt-1 text-2xl font-semibold tracking-tight text-highlighted">
              {{ activeChartMetric === 'revenue' ? '$84,280.42' : '1,429' }}
            </p>
          </div>
          <span class="flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <UIcon name="i-lucide-trending-up" class="size-3.5" />
            +12.5%
          </span>
        </div>

        <AreaChart
          :key="`${activeChartMetric}-${colorMode.value}`"
          class="mt-8"
          :data="performanceData"
          :categories="chartCategories"
          :height="256"
          :x-formatter="chartXFormatter"
          :y-formatter="chartYFormatter"
          :x-num-ticks="6"
          :y-num-ticks="5"
          :y-grid-line="true"
          :hide-legend="true"
          :gradient-stops="[
            { offset: '0%', stopOpacity: 0.16 },
            { offset: '100%', stopOpacity: 0 },
          ]"
        />
      </MCard>

      <MCard title="Traffic sources" description="58,150 total visitors">
        <div class="space-y-5">
          <div v-for="source in sources" :key="source.label">
            <div class="mb-2 flex items-center justify-between gap-3 text-xs">
              <span class="font-medium text-highlighted">{{ source.label }}</span>
              <span class="text-muted">{{ source.visits }} · {{ source.value }}</span>
            </div>
            <div class="h-1.5 overflow-hidden rounded-full bg-elevated">
              <div class="h-full rounded-full bg-neutral-950 dark:bg-white" :style="{ width: source.width }" />
            </div>
          </div>
        </div>

        <template #footer>
          <UButton
            color="neutral"
            variant="ghost"
            label="View analytics"
            trailing-icon="i-lucide-arrow-right"
            block
            class="justify-between text-xs"
            to="/analytics"
          />
        </template>
      </MCard>
    </section>

    <section class="grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.7fr)]">
      <MCard
        title="Recent orders"
        description="The latest transactions from your store"
        content="flush"
      >
        <template #actions>
          <UButton
            color="neutral"
            variant="ghost"
            label="View all"
            trailing-icon="i-lucide-arrow-up-right"
            class="text-xs"
            to="/orders"
          />
        </template>

        <UTable
          :data="orders"
          :columns="orderColumns"
        >
          <template #customer-cell="{ row }">
            <div class="flex items-center gap-3">
              <UAvatar :alt="row.original.initials" size="2xs" class="ring-1 ring-default" />
              <div class="min-w-0">
                <p class="truncate font-medium text-highlighted">
                  {{ row.original.customer }}
                </p>
                <p class="truncate text-xs text-dimmed">
                  {{ row.original.email }}
                </p>
              </div>
            </div>
          </template>

          <template #id-cell="{ row }">
            <span class="font-mono text-xs text-muted">{{ row.original.id }}</span>
          </template>

          <template #status-cell="{ row }">
            <UBadge :color="statusColor(row.original.status)" variant="subtle" size="sm">
              {{ row.original.status }}
            </UBadge>
          </template>

          <template #amount-cell="{ row }">
            <span class="font-medium text-highlighted">{{ row.original.amount }}</span>
          </template>

          <template #date-cell="{ row }">
            <span class="text-muted">{{ row.original.date }}</span>
          </template>
        </UTable>
      </MCard>

      <MCard title="Live activity" description="Updates across your workspace">
        <template #actions>
          <span class="relative flex size-2">
            <span class="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span class="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
        </template>

        <ol class="space-y-0">
          <li v-for="(item, index) in activity" :key="item.title" class="relative flex gap-3 pb-6 last:pb-0">
            <span
              v-if="index < activity.length - 1"
              class="absolute left-4 top-8 h-[calc(100%-2rem)] w-px bg-border"
            />
            <span class="z-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-default bg-default text-muted shadow-xs">
              <UIcon :name="item.icon" class="size-3.5" />
            </span>
            <div class="min-w-0 flex-1 pt-0.5">
              <div class="flex items-start justify-between gap-3">
                <p class="text-xs font-medium text-highlighted">
                  {{ item.title }}
                </p>
                <time class="shrink-0 text-[10px] text-dimmed">{{ item.time }}</time>
              </div>
              <p class="mt-1 text-xs leading-relaxed text-muted">
                {{ item.description }}
              </p>
            </div>
          </li>
        </ol>
      </MCard>
    </section>
  </div>
</template>
