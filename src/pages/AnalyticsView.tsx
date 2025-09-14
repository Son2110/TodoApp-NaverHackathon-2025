import { useState, useEffect, useMemo } from 'react';
import dayjs from 'dayjs';
import { useTaskStore } from '../store/taskStore';
import {
  calculateProductivityScore,
  calculateProcrastinationIndex,
  formatDuration
} from '../utils/taskUtils';

const AnalyticsView = () => {
  const { tasks, fetchTasks, loading } = useTaskStore();
  const [timeRange, setTimeRange] = useState('7'); // days
  
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);
  
  // Filter tasks based on selected time range
  const filteredTasks = useMemo(() => {
    if (timeRange === 'all') return tasks;
    
    const cutoffDate = dayjs().subtract(parseInt(timeRange), 'day').toDate();
    return tasks.filter(task => {
      return dayjs(task.createdAt).isAfter(cutoffDate) || 
             dayjs(task.dueDate).isAfter(cutoffDate) ||
             (task.completedAt && dayjs(task.completedAt).isAfter(cutoffDate));
    });
  }, [tasks, timeRange]);
  
  // Calculate statistics
  const stats = useMemo(() => {
    const completed = filteredTasks.filter(task => task.status === 'completed');
    const overdue = filteredTasks.filter(task => 
      task.status === 'overdue' || 
      (task.status !== 'completed' && dayjs(task.dueDate).isBefore(dayjs()))
    );
    const pending = filteredTasks.filter(task => 
      task.status === 'pending' || task.status === 'in-progress'
    );
    
    // Task completion rate
    const completionRate = filteredTasks.length > 0
      ? Math.round((completed.length / filteredTasks.length) * 100)
      : 0;
    
    // Time efficiency (estimated vs actual)
    let timeEfficiency = 0;
    let timeAccuracy = 0;
    
    if (completed.length > 0) {
      const completedWithTimes = completed.filter(task => task.actualTime !== undefined);
      
      if (completedWithTimes.length > 0) {
        const totalEstimated = completedWithTimes.reduce((sum, task) => sum + task.estimatedTime, 0);
        const totalActual = completedWithTimes.reduce((sum, task) => sum + (task.actualTime || 0), 0);
        
        // Time efficiency (lower is better, but cap at 100%)
        timeEfficiency = totalEstimated > 0
          ? Math.min(Math.round((totalEstimated / totalActual) * 100), 100)
          : 0;
        
        // Time estimation accuracy (higher is better)
        timeAccuracy = completedWithTimes.reduce((sum, task) => {
          if (!task.actualTime) return sum;
          const taskAccuracy = Math.min(
            task.estimatedTime > task.actualTime 
              ? task.actualTime / task.estimatedTime 
              : task.estimatedTime / task.actualTime,
            1
          );
          return sum + taskAccuracy;
        }, 0) / completedWithTimes.length * 100;
      }
    }
    
    // Category distribution
    const categoryMap: Record<string, number> = {};
    filteredTasks.forEach(task => {
      if (!categoryMap[task.category]) {
        categoryMap[task.category] = 0;
      }
      categoryMap[task.category]++;
    });
    
    const categories = Object.entries(categoryMap)
      .map(([category, count]) => ({ 
        category, 
        count,
        percentage: Math.round((count / filteredTasks.length) * 100) 
      }))
      .sort((a, b) => b.count - a.count);
    
    // Priority distribution
    const priorityMap: Record<string, number> = {
      low: 0,
      medium: 0,
      high: 0,
      urgent: 0
    };
    
    filteredTasks.forEach(task => {
      priorityMap[task.priority]++;
    });
    
    const priorities = Object.entries(priorityMap)
      .map(([priority, count]) => ({ 
        priority, 
        count,
        percentage: filteredTasks.length > 0 ? Math.round((count / filteredTasks.length) * 100) : 0
      }))
      .sort((a, b) => {
        const order = { urgent: 0, high: 1, medium: 2, low: 3 };
        return order[a.priority as keyof typeof order] - order[b.priority as keyof typeof order];
      });
    
    // Completion pattern by day of week
    const completionByDay: Record<string, { completed: number, total: number }> = {
      'Mon': { completed: 0, total: 0 },
      'Tue': { completed: 0, total: 0 },
      'Wed': { completed: 0, total: 0 },
      'Thu': { completed: 0, total: 0 },
      'Fri': { completed: 0, total: 0 },
      'Sat': { completed: 0, total: 0 },
      'Sun': { completed: 0, total: 0 }
    };
    
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    completed.forEach(task => {
      if (task.completedAt) {
        const day = dayNames[dayjs(task.completedAt).day()];
        completionByDay[day].completed++;
      }
    });
    
    filteredTasks.forEach(task => {
      const day = dayNames[dayjs(task.dueDate).day()];
      completionByDay[day].total++;
    });
    
    // Calculate procrastination index
    const procrastinationIndex = calculateProcrastinationIndex(filteredTasks);
    
    // Calculate productivity score
    const productivityScore = calculateProductivityScore(filteredTasks);
    
    // Task timing patterns
    let morningTasks = 0;
    let afternoonTasks = 0;
    let eveningTasks = 0;
    let nightTasks = 0;
    
    completed.forEach(task => {
      if (!task.completedAt) return;
      
      const hour = dayjs(task.completedAt).hour();
      
      if (hour >= 5 && hour < 12) morningTasks++;
      else if (hour >= 12 && hour < 17) afternoonTasks++;
      else if (hour >= 17 && hour < 22) eveningTasks++;
      else nightTasks++;
    });
    
    const totalCompletedWithTime = morningTasks + afternoonTasks + eveningTasks + nightTasks;
    
    const timeOfDay = [
      { 
        name: 'Morning (5AM-12PM)',
        count: morningTasks,
        percentage: totalCompletedWithTime > 0 ? Math.round((morningTasks / totalCompletedWithTime) * 100) : 0
      },
      { 
        name: 'Afternoon (12PM-5PM)',
        count: afternoonTasks,
        percentage: totalCompletedWithTime > 0 ? Math.round((afternoonTasks / totalCompletedWithTime) * 100) : 0
      },
      { 
        name: 'Evening (5PM-10PM)',
        count: eveningTasks,
        percentage: totalCompletedWithTime > 0 ? Math.round((eveningTasks / totalCompletedWithTime) * 100) : 0
      },
      { 
        name: 'Night (10PM-5AM)',
        count: nightTasks,
        percentage: totalCompletedWithTime > 0 ? Math.round((nightTasks / totalCompletedWithTime) * 100) : 0
      }
    ].sort((a, b) => b.count - a.count);
    
    return {
      total: filteredTasks.length,
      completed: completed.length,
      overdue: overdue.length,
      pending: pending.length,
      completionRate,
      timeEfficiency,
      timeAccuracy,
      categories,
      priorities,
      completionByDay,
      procrastinationIndex,
      productivityScore,
      timeOfDay,
      averageTimePerTask: completed.length > 0
        ? Math.round(completed.reduce((sum, task) => sum + (task.actualTime || 0), 0) / completed.length)
        : 0
    };
  }, [filteredTasks]);

  // Get most productive category
  interface ProductiveCategory {
    name: string;
    rate: number;
    completed: number;
    total: number;
  }
  
  const mostProductiveCategory = useMemo<ProductiveCategory | null>(() => {
    if (stats.categories.length === 0) return null;
    
    const categoryCompletion: Record<string, { completed: number, total: number }> = {};
    
    filteredTasks.forEach(task => {
      if (!categoryCompletion[task.category]) {
        categoryCompletion[task.category] = { completed: 0, total: 0 };
      }
      
      categoryCompletion[task.category].total++;
      
      if (task.status === 'completed') {
        categoryCompletion[task.category].completed++;
      }
    });
    
    let bestCategory: ProductiveCategory | null = null;
    let bestRate = 0;
    
    Object.entries(categoryCompletion).forEach(([category, data]) => {
      if (data.total >= 3) { // Minimum threshold to be considered
        const rate = data.completed / data.total;
        if (rate > bestRate) {
          bestRate = rate;
          bestCategory = { 
            name: category, 
            rate: Math.round(rate * 100),
            completed: data.completed,
            total: data.total
          };
        }
      }
    });
    
    return bestCategory;
  }, [filteredTasks, stats.categories]);
  
  // Find best and worst time of day
  const bestTimeOfDay = stats.timeOfDay.length > 0 && stats.timeOfDay[0].count > 0
    ? stats.timeOfDay[0]
    : null;
  
  // Function to generate bar graph
  const BarGraph = ({ title, data }: { title: string, data: { label: string, value: number, color: string }[] }) => {
    return (
      <div className="mb-6">
        <h3 className="text-md font-medium mb-3">{title}</h3>
        <div className="space-y-2">
          {data.map((item, index) => (
            <div key={index}>
              <div className="flex justify-between text-xs mb-1">
                <span>{item.label}</span>
                <span>{item.value}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div 
                  className={`h-2 rounded-full ${item.color}`} 
                  style={{ width: `${Math.max(item.value, 1)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  // Function to generate donut chart (simplified version with colored blocks)
  const DonutChart = ({ title, data }: { title: string, data: { label: string, value: number, color: string }[] }) => {
    return (
      <div className="mb-6">
        <h3 className="text-md font-medium mb-3">{title}</h3>
        <div className="flex flex-wrap gap-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center">
              <div className={`w-3 h-3 ${item.color} rounded-sm mr-1`}></div>
              <span className="text-xs">
                {item.label} ({item.value}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="7">Last 7 days</option>
          <option value="14">Last 14 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 3 months</option>
          <option value="all">All time</option>
        </select>
      </div>
      
      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-solid border-blue-500 border-r-transparent"></div>
          <p className="mt-2 text-gray-600">Loading analytics...</p>
        </div>
      ) : stats.total === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-lg">
          <p className="text-gray-500 text-lg">No task data available for analysis</p>
          <p className="text-sm text-gray-400 mt-2">
            Create some tasks and complete them to see analytics
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Summary Cards */}
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
            <h3 className="text-gray-500 text-sm mb-2">Productivity Score</h3>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold">{stats.productivityScore}</span>
              <span className="text-gray-500 ml-1">/100</span>
            </div>
            <div className="mt-4 flex items-center">
              <div className="h-2 flex-1 bg-gray-200 rounded-full">
                <div 
                  className={`h-2 rounded-full ${
                    stats.productivityScore >= 80 ? 'bg-green-500' : 
                    stats.productivityScore >= 60 ? 'bg-yellow-500' : 
                    'bg-red-500'
                  }`}
                  style={{ width: `${stats.productivityScore}%` }}
                ></div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
            <h3 className="text-gray-500 text-sm mb-2">Task Completion Rate</h3>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold">{stats.completionRate}%</span>
            </div>
            <div className="mt-4 text-sm">
              <span className="text-green-600 font-medium">{stats.completed}</span> completed / 
              <span className="text-gray-500"> {stats.total} total</span>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
            <h3 className="text-gray-500 text-sm mb-2">Time Estimation Accuracy</h3>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold">{Math.round(stats.timeAccuracy)}%</span>
            </div>
            <div className="mt-4 text-sm text-gray-500">
              Average time per task: {formatDuration(stats.averageTimePerTask)}
            </div>
          </div>
          
          {/* Procrastination Index */}
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 md:col-span-3">
            <h3 className="text-gray-500 text-sm mb-2">Procrastination Index</h3>
            <div className="flex items-center">
              <div className="h-4 flex-1 bg-gray-200 rounded-full">
                <div 
                  className={`h-4 rounded-full ${
                    stats.procrastinationIndex <= 25 ? 'bg-green-500' : 
                    stats.procrastinationIndex <= 50 ? 'bg-yellow-500' : 
                    stats.procrastinationIndex <= 75 ? 'bg-orange-500' : 
                    'bg-red-500'
                  }`}
                  style={{ width: `${stats.procrastinationIndex}%` }}
                ></div>
              </div>
              <span className="ml-4 font-bold">{Math.round(stats.procrastinationIndex)}%</span>
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>Early Finisher</span>
              <span>Last Minute</span>
            </div>
          </div>
          
          {/* Task Distribution by Priority and Category */}
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
            <BarGraph 
              title="Tasks by Priority" 
              data={[
                { label: 'Urgent', value: stats.priorities.find(p => p.priority === 'urgent')?.percentage || 0, color: 'bg-red-500' },
                { label: 'High', value: stats.priorities.find(p => p.priority === 'high')?.percentage || 0, color: 'bg-orange-500' },
                { label: 'Medium', value: stats.priorities.find(p => p.priority === 'medium')?.percentage || 0, color: 'bg-yellow-500' },
                { label: 'Low', value: stats.priorities.find(p => p.priority === 'low')?.percentage || 0, color: 'bg-blue-500' }
              ]}
            />
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 md:col-span-2">
            <h3 className="text-md font-medium mb-3">Top Categories</h3>
            <div className="grid grid-cols-2 gap-4">
              {stats.categories.slice(0, 4).map((cat, idx) => (
                <div key={idx} className="border rounded-lg p-3 bg-gray-50">
                  <div className="text-sm font-medium">{cat.category}</div>
                  <div className="text-xl font-bold mt-1">{cat.count}</div>
                  <div className="text-xs text-gray-500">
                    {cat.percentage}% of all tasks
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Most Productive Time and Category */}
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 md:col-span-2">
            <h3 className="text-md font-medium mb-3">Your Productivity Patterns</h3>
            {bestTimeOfDay ? (
              <div className="mb-4">
                <div className="text-sm font-medium">Best Time to Work</div>
                <div className="text-lg mt-1">
                  <span className="font-bold">{bestTimeOfDay.name}</span>
                  <span className="text-sm text-gray-500 ml-2">
                    ({bestTimeOfDay.percentage}% of completed tasks)
                  </span>
                </div>
              </div>
            ) : (
              <div className="mb-4 text-gray-500">
                Complete more tasks to see your best work time
              </div>
            )}
            
            {mostProductiveCategory ? (
              <div>
                <div className="text-sm font-medium">Most Productive Category</div>
                <div className="text-lg mt-1">
                  <span className="font-bold">{mostProductiveCategory.name}</span>
                  <span className="text-sm text-gray-500 ml-2">
                    ({mostProductiveCategory.rate}% completion rate)
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-gray-500">
                Complete more tasks to see your most productive category
              </div>
            )}
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
            <DonutChart 
              title="Completion by Time of Day" 
              data={stats.timeOfDay.map(item => ({
                label: item.name.split(' ')[0],
                value: item.percentage,
                color: 
                  item.name.includes('Morning') ? 'bg-yellow-300' :
                  item.name.includes('Afternoon') ? 'bg-blue-300' :
                  item.name.includes('Evening') ? 'bg-purple-300' : 'bg-gray-700'
              }))}
            />
          </div>
          
          {/* Day of Week Performance */}
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 md:col-span-3">
            <h3 className="text-md font-medium mb-3">Day of Week Performance</h3>
            <div className="grid grid-cols-7 gap-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => {
                const dayData = stats.completionByDay[day];
                const completionRate = dayData.total > 0 
                  ? Math.round((dayData.completed / dayData.total) * 100) 
                  : 0;
                
                return (
                  <div key={day} className="text-center">
                    <div className="text-sm font-medium">{day}</div>
                    <div 
                      className="mt-2 mx-auto rounded-full"
                      style={{ 
                        width: '40px', 
                        height: '40px',
                        background: `conic-gradient(#4ade80 ${completionRate * 3.6}deg, #e5e7eb 0deg)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <div className="bg-white rounded-full w-6 h-6 flex items-center justify-center">
                        <span className="text-xs font-bold">{completionRate}%</span>
                      </div>
                    </div>
                    <div className="text-xs mt-2 text-gray-500">
                      {dayData.completed}/{dayData.total}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsView;
