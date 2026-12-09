"use strict"

const applyFiltersButton = document.getElementById("apply-filters");
const searchBox = document.getElementById("search");
let bookmarkButtons = document.getElementsByClassName("toggle-bookmark");
let categoryFilter = document.getElementById("categories");
let locationFilter = document.getElementById("locations");
let bookmarkFilter = document.getElementById("show-bookmarks");
let resources = [];

if(!localStorage.getItem("resources") == null) {
    resources = JSON.parse(localStorage.getItem("resources"));
}

console.log(resources);



function addResource(id, name, category, audience, location, nextStep, link, description, bookmarked) {
    // create a new resource object and add it to the resources array
    resources.push({id, name, category, audience, location, nextStep, link, description, bookmarked});
}

function displayResources(resourceList) {
    const main = document.getElementById("main-content");
    // remove any previously displayed resource cards
    main.innerHTML = "";
    
    if (resourceList.length > 0) {
        // display resources
        for (let resource of resourceList) {
            const newCard = main.appendChild(document.createElement("div"));
            newCard.classList = "resourceCard";
            newCard.setAttribute('id', `${resource.id}-card`);
            newCard.innerHTML = 
                `<a href=${resource.link}><h4>${resource.name}</h4></a>
                ${resource.description}
                `;
            if (resource.bookmarked) {
                newCard.innerHTML += `<button type="button" class="toggle-bookmark" id=${resource.id}-BM>Remove Bookmark</button>`;
            } else {
                newCard.innerHTML += `<button type="button" class="toggle-bookmark" id=${resource.id}-BM>Add Bookmark</button>`;
            }
        }
    } else {
        const noneFoundMessage = main.appendChild(document.createElement("p"));
        noneFoundMessage.innerText = "No resources found.";
    }
}

function populateCategories() {
    // create array of existing categories
    let categoryList = [];
    for (let resource of resources) {
        if(!categoryList.includes(resource.category)) {
            categoryList.push(resource.category);
        }
    }
    categoryList.sort();

    // add categories to dropdown
    const categorySelect = document.getElementById("categories");
    for (let category of categoryList) {
        const node = document.createElement("option");
        node.value = category;
        node.innerText = category;
        categorySelect.appendChild(node);
    }
}

function populateLocations() {
    // create array of existing locations
    let locationList = [];
    for (let resource of resources) {
        if(!locationList.includes(resource.location)) {
            locationList.push(resource.location);
        }
    }
    locationList.sort();

    // add locations to dropdown
    const locationSelect = document.getElementById("locations");
    for (let location of locationList) {
        const node = document.createElement("option");
        node.value = location;
        node.innerText = location;
        locationSelect.appendChild(node);
    }
}

function applyFilters() {
    // display resources that match the selected filters
    let filteredResources = resources.filter(checkFilters);
    displayResources(filteredResources);
}

function checkFilters(resource) {
    // filter to resources that match the all applied filters
/*     if(categoryFilter.value == "all-categories" || resource.category == categoryFilter.value) {
        if (locationFilter.value == "all-locations" || resource.location == locationFilter.value) {
            if (!bookmarkFilter.checked || resource.bookmarked) {
                return true;
            } else {
                return false;
            }
        } else {
            return false;
        }
    } else {
        return false;
    } */

    // filter to resources that match the all applied filters
    if((categoryFilter.value == "all-categories" || resource.category == categoryFilter.value) 
        && (locationFilter.value == "all-locations" || resource.location == locationFilter.value)
        && (!bookmarkFilter.checked || resource.bookmarked)) {
        return true;
    } else {
        return false;
    }
}

function applySearch() {

    let searchBy = document.getElementById("searchby").value;
    let searchedResources = [];
    if (searchBy == "name") {
        searchedResources = resources.filter(function (resource) {
            return resource.name.toUpperCase().indexOf(searchBox.value.toUpperCase()) >= 0;
        });
    } else if (searchBy == "description") {
        searchedResources = resources.filter(function (resource) {
            return resource.description.toUpperCase().indexOf(searchBox.value.toUpperCase()) >= 0;
        });
    }
    displayResources(searchedResources);
}

function resetFilters() {
    categoryFilter.selectedIndex = 0;
    locationFilter.selectedIndex = 0;
    searchBox.value = "";
    displayResources(resources);
}

function toggleBookmark(evt) {
    const buttonID = evt.currentTarget.id;
    const resourceID = buttonID.substring(0,buttonID.length-3);

    console.log(resourceID);

    for (let resource of resources) {
        if (resource.id == resourceID) {
            if (resource.bookmarked) {
                resource.bookmarked = false;
                document.getElementById(buttonID).innerText = "Add Bookmark";
            } else {
                resource.bookmarked = true;
                document.getElementById(buttonID).innerText = "Remove Bookmark";
            }
        }
    }

    let bookmarks = resources.filter(function (resource) {
            return resource.bookmarked == true;
    });

    //displayResources(resources);
    console.log(bookmarks);

}



// populate resources array with resource objects
addResource(
    "blackboard-support",
    "Blackboard Support",
    "Academic Resources",
    "Students",
    "Online",
    "Call or chat",
    "https://www.fhsu.edu/learningtechnologies/blackboard/",
    "Our Blackboard Support team ensures that faculty and staff have the tools and assistance needed for a smooth, reliable experience in Blackboard Ultra.",
    false
);

addResource(
    "financial-aid",
    "Financial Aid",
    "Costs, Scholarships, and Finances",
    "Students",
    "Online",
    "Apply online",
    "https://www.fhsu.edu/finaid/",
    "We're here to help you throughout your educational career with us - and beyond. That means that our Financial Assistance Office will help navigate opportunities that make your college career fiscally easier, and your future pockets as full as you want them.",
    false
);

addResource(
    "parking-permits",
    "Parking Permits",
    "University Resources",
    "Students",
    "On campus",
    "Pick up permit at the University Police Department",
    "https://www.fhsu.edu/finaid/",
    "Parking Permits are required for all motorized vehicles (including Motorcycles, Mopeds and Motor scooters) parked on campus during the University term.",
    false
);

addResource(
    "course-search",
    "Course Search",
    "Academic Resources",
    "Students",
    "Online",
    "Search for available courses",
    "https://webapps.fhsu.edu/semestercoursesearch/",
    "To search for a course, select the options available and click the Search button.",
    false
);


addResource(
    "online-tutoring",
    "Online Tutoring",
    "Academic Resources",
    "Students",
    "Online",
    "Register for a tutoring session",
    "https://www.fhsu.edu/success/online/tutoring/",
    "Take advantage of help in a variety of subjects!  Mathematics, ESOL, Live Writing Help, English, Business, Sciences, Computer Science & Technology, Nursing, Social Sciences, Languages, Study Skills.",
    false
);


addResource(
    "study-abroad",
    "Study Abroad",
    "Student Life",
    "Students",
    "Online",
    "Explore Study Abroad opportunities",
    "https://www.fhsu.edu/studyabroad/",
    "Education is everywhere - especially all over the globe. At Fort Hays State, we stand by our mission to helping transform your mind and advance your future, and an experience in a new country only adds to that innovation.",
    false
);


addResource(
    "student-employment",
    "Student Employment",
    "Careers and Jobs",
    "Students",
    "Online",
    "Search student job opportunities",
    "https://www.fhsu.edu/humanresourceoffice/student-employment/",
    "The FHSU Student Employment Office (SEO) coordinates three student employment programs.",
    false
);


addResource(
    "career-exploration",
    "Career Exploration",
    "Careers and Jobs",
    "Students",
    "Online",
    "Search for available courses",
    "https://www.fhsu.edu/career/career-exploration/",
    "Career Exploration assists students in understanding the relationships that exist between academic experiences and career fields. It promotes self-exploration, decision-making, and the acquisition of academic and career information.",
    false
);


addResource(
    "scholarships",
    "Scholarships",
    "Costs, Scholarships, and Finances",
    "Students",
    "Online",
    "Apply for scholarships",
    "https://www.fhsu.edu/finaid/scholarships/",
    "The online scholarship application will automatically match and recommend scholarships for which you are eligible, as well as allow you to search for and select scholarships for which you wish to apply.",
    false
);


addResource(
    "student-handbook",
    "Student Handbook",
    "University Resources",
    "Students",
    "Online",
    "Read the Student Handbook",
    "https://www.fhsu.edu/student-handbook/",
    "The Handbook for Students is designed to orient you to FHSU as you begin this journey.",
    false
);


addResource(
    "greek-life",
    "Greek Life",
    "Student Life",
    "Students",
    "Online",
    "Register for formal recruitment",
    "https://www.fhsu.edu/engage/greek/",
    "We currently have 9 chapters, 4 fraternities and 5 sororities, each with its own unique culture and traditions.",
    false
);


addResource(
    "tiger-card",
    "Tiger Card",
    "University Resources",
    "Students",
    "On campus",
    "Get a Tiger Card at the Tiger Card Center in the Memorial Union, room 208",
    "https://www.fhsu.edu/tigercard/",
    "Please be prepared to present a valid photo ID including a current government issued driver's license, military ID, passport, other state-issued photo ID when obtaining your Tiger Card.",
    false
);



// display resource cards
displayResources(resources);
// populate filters with existing options
populateCategories();
populateLocations();

// apply filters when any filter is changed
categoryFilter.addEventListener("change", applyFilters);
locationFilter.addEventListener("change", applyFilters);
bookmarkFilter.addEventListener("change", applyFilters);
// search when user types in search box
searchBox.addEventListener("keyup", applySearch);
// reset filters to defaults
document.getElementById("clear-filters").addEventListener("click", resetFilters);

for(let bookmarkButton of bookmarkButtons) {
    bookmarkButton.addEventListener("click", toggleBookmark);
    console.log(resources);
    localStorage.setItem("resources",JSON.stringify(resources));
}
