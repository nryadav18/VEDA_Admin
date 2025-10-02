const SidebarData = [
    {
        label: "STATS",
        isMainMenu: true,
    },
    {
        label: "Dashboard",
        icon: "mdi mdi-home-variant-outline",
        url: "/vedaadmin/dashboard",
        issubMenubadge: true,
    },
    {
        label: "Users",
        isMainMenu: true,
    },
    {
        label: "User Stats",
        icon: "mdi mdi-home-variant-outline",
        url: "/vedaadmin/Users",
        issubMenubadge: true,
    },
    {
        label: "BRANCH-EVENTS",
        isMainMenu: true,
    },
    {
        label: "Departments",
        icon: "mdi mdi-briefcase-variant-outline",
        subItem: [
            { sublabel: "View", link: "/vedaadmin/ViewDepartments" },
            { sublabel: "Update", 
                subMenu: [
                    {  title : "Add", link : "/vedaadmin/AddDepartments" },
                    {  title : "Edit", link : "/vedaadmin/EditDepartment" },
                ]
            },
        ],
    },
    {
        label: "Events",
        icon: "ri-eraser-fill",
        subItem: [
            { sublabel: "View Events", link: "/vedaadmin/ViewEvents" },
            { sublabel: "Update Events", 
                subMenu: [
                    {  title : "Add Events", link : "/vedaadmin/AddEvent" },
                    {  title : "Edit Events", link : "/vedaadmin/EditEvent" },
                ]
            },
        ],
    },
    {
        label: "COORDINATORS",
        isMainMenu: true,
    },
    {
        label: "Faculty Admins",
        icon: "mdi mdi-account-circle-outline",
        
        subItem: [
            { sublabel: "View Admins", link: "/vedaadmin/ViewFaculty" },
            { sublabel: "Update Admins", 
                subMenu: [
                    {  title : "Add Admins", link : "/vedaadmin/AddFaculty" },
                    {  title : "Edit Admins", link : "/vedaadmin/EditFaculty" },
                ]
            },
        ],
    },
    {
        label: "Student Admins",
        icon: "mdi mdi-format-page-break",
        subItem: [
            { sublabel: "View Admins", link: "/vedaadmin/ViewStudent" },
            { sublabel: "Update Admins" ,
                subMenu: [
                    {  title : "Add Admins", link : "/vedaadmin/AddStudent" },
                    {  title : "Edit Admins", link : "/vedaadmin/EditStudent" },
                ]
            },
        ],
    },
    
   
]
export default SidebarData;