export const initialState = {
    // Initial state for filters
    // This state is used to manage the filters (dropdowns in header doctor list) in the application
    loading: false,
    error: null,
    
    filters: {
        // Core filters
        isDefaultView: true,

        // Professional filters
        skills: [], // Medical skills
        
        // appointment types 
        appointmentTypes: [
            {id: 0, value: "online", label: "آنلاین"},
            {id: 1, value: "in-person", label: "حضوری"},
            {id: 2, value: "phone", label: "تلفنی"},
        ], // Types of appointments (e.g., online, in-person)


        // Services
        services: [],
        neighborhoods:[],
        // Location filters  
        states: [],     // States/provinces
        citys: [],     // citys

        // Personal filters
        gender: [
            {id:0,value:"خانم", label:"خانم"},
            {id :1 ,value :'آقا',label:"آقا"}

        ],     // Doctor's gender
    },
};