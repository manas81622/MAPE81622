// This file simulates a backend API call.
// In a real application, this logic would be on a server.
export const mockBackendApiCall = (data) => {
    return new Promise(resolve => {
        setTimeout(() => {
            // --- This is our simple "Rule Engine" based on UDCPR ---
            const plotArea = parseFloat(data.plot?.area || data.building?.area || 0);
            const buildingArea = parseFloat(data.building?.area || 0);
            const roadWidth = parseFloat(data.road?.width || 0);

            let result = {
                plot_area_sqm: plotArea.toFixed(2),
                permissible_fsi: 1.1, // Default FSI
                max_building_height_m: 15,
                max_floors: 'G + 3',
                status: 'Compliant',
                message: 'Existing building footprint is within permissible limits.'
            };

            // Rule 1: Adjust FSI based on road width (simplified from UDCPR Table 6G)
            if (roadWidth >= 15) {
                result.permissible_fsi = 2.1;
            } else if (roadWidth >= 12) {
                result.permissible_fsi = 2.0;
            } else if (roadWidth >= 9) {
                result.permissible_fsi = 1.7;
            }

            result.max_builtup_area_sqm = (plotArea * result.permissible_fsi).toFixed(2);
            // Assuming 50% ground coverage is a general rule for this prototype
            result.permissible_footprint_sqm = (plotArea * 0.5).toFixed(2); 

            // Rule 2: Check for violation
            if (buildingArea > result.permissible_footprint_sqm) {
                result.status = 'Violation';
                result.message = `Building footprint (${buildingArea.toFixed(2)} m²) may exceed the permissible ground coverage of ${result.permissible_footprint_sqm} m².`;
            }
            
            resolve(result);
        }, 1000); // Simulate a 1-second network delay
    });
};