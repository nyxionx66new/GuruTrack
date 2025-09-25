import { seedService } from './seedService'

// Application initialization service
export const initializeApp = async () => {
  try {
    console.log('Initializing GuruTrack application...')
    
    // Check if database is already seeded
    const isSeeded = await seedService.isDatabaseSeeded()
    
    if (!isSeeded) {
      console.log('Database is empty. Would you like to seed with sample data?')
      
      // In a production app, you might want to ask the user
      // For now, we'll automatically seed if empty
      const seedResult = await seedService.seedDatabase()
      
      console.log('Database seeding completed:', seedResult)
      
      return {
        initialized: true,
        seeded: true,
        seedResult
      }
    } else {
      console.log('Database already contains data')
      return {
        initialized: true,
        seeded: false
      }
    }
    
  } catch (error) {
    console.error('Application initialization failed:', error)
    return {
      initialized: false,
      error: error.message
    }
  }
}

// Admin utility to seed database manually
export const manualSeedDatabase = async () => {
  try {
    const result = await seedService.seedDatabase()
    return { success: true, result }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

export default initializeApp