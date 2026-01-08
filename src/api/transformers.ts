// /**
//  * API Response Transformers
//  * Converts API responses from PascalCase/snake_case to camelCase
//  */

// /**
//  * Converts a string from PascalCase or snake_case to camelCase
//  */
// function toCamelCase(str: string): string {
//   // Handle PascalCase (e.g., "FirstName" -> "firstName")
//   if (/^[A-Z]/.test(str)) {
//     return str.charAt(0).toLowerCase() + str.slice(1)
//   }
  
//   // Handle snake_case (e.g., "first_name" -> "firstName")
//   return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase())
// }

// /**
//  * Recursively converts all object keys to camelCase
//  */
// export function transformToCamelCase<T = any>(obj: any): T {
//   if (obj === null || obj === undefined) {
//     return obj
//   }

//   // Handle arrays
//   if (Array.isArray(obj)) {
//     return obj.map(item => transformToCamelCase(item)) as T
//   }

//   // Handle objects
//   if (typeof obj === 'object' && obj.constructor === Object) {
//     const transformed: Record<string, any> = {}
    
//     for (const [key, value] of Object.entries(obj)) {
//       const camelKey = toCamelCase(key)
//       transformed[camelKey] = transformToCamelCase(value)
//     }
    
//     return transformed as T
//   }

//   // Return primitives as-is
//   return obj
// }

// /**
//  * Axios response transformer that converts response data to camelCase
//  * Use this in Axios interceptors or individual requests
//  */
// export function camelCaseResponseTransformer(data: any): any {
//   // Only transform if data is an object or array
//   if (typeof data === 'object') {
//     return transformToCamelCase(data)
//   }
  
//   return data
// }
