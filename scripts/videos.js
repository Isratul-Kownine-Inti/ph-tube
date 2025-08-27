const loadCategories = () => {
    fetch(" https://openapi.programming-hero.com/api/phero-tube/categories")
        .then(res => res.json())
        .then(data => displayCategories(data.categories))
        .catch(error => console.error(error))
}


const getTimeString = (time) => {
    const hours = parseInt(time / 3600);
    let remainingSecond = time % 3600;
    const minutes = parseInt(remainingSecond / 60);
    remainingSecond = remainingSecond % 60;
    return `${hours} hour ${minutes} minute ${remainingSecond} second ago`;

}


const removeActiveClass = () => {
    const buttons = document.getElementsByClassName("category-btn");
    for (let button of buttons) {
        button.classList.remove("active");
    }
}
// to load videos 

const loadVideos = (searchTitle = "") => {
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchTitle}`)
        .then(res => res.json())
        .then(data => displayVideos(data.videos))
        .catch(error => console.error(error))
}

const loadVideoDetails = async (videoId) => {
    console.log(videoId);
    const url = `https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`
    const res = await fetch(url);
    const data = await res.json();
    displayVideoDetails(data.video)
}

const displayVideoDetails = (video) => {
    console.log(video)
    const videoDetailsContainer = document.getElementById("detailsContainer");
    videoDetailsContainer.innerHTML = `
     <img src="${video.thumbnail}"/>
      <h5 class="font-bold ">Description : </h5>
      <p>${video.description}</p>
    `


    document.getElementById("customModal").showModal();
}

const loadCategoryVideos = (id) => {
    // alert(id);
    fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${id}`)
        .then(res => res.json())
        .then(data => {

            // remove the active class from all buttons 
            removeActiveClass();
            const activeButton = document.getElementById(`btn-${id}`);
            activeButton.classList.add("active")
            console.log(activeButton)
            displayVideos(data.category)
        })
        .catch(error => console.error(error))
}




// to show the videos 

const displayVideos = (videos) => {
    const videosContainer = document.getElementById("videos");
    videosContainer.innerHTML = "";

    if (videos.length == 0) {
        videosContainer.classList.remove("grid")
        videosContainer.innerHTML = `
           <div class="min-h-[300px] w-full flex flex-col justify-center items-center">
                <img src="assets/Icon.png"/>
                <h class="text-3xl font-bold">No contents here in this category</h2>
           </div>
              
        
        `
    }

    else {
        videosContainer.classList.add("grid")

    }
    videos.forEach(video => {
        console.log(video);

        const card = document.createElement("div");
        card.classList = "card card-compact";
        card.innerHTML = `
         <figure class="h-[200px] relative">
    <img
      src= ${video.thumbnail}
      class="h-full w-full object-cover"
      alt="Shoes" />
      ${video.others.posted_date?.length == 0 ? "" : `<span class="absolute right-2 bottom-2 bg-black text-white rounded p-1">
        ${getTimeString(video.others.posted_date)}</span>
`
            }
  </figure>
  <div class="px-0 py-2 flex gap-2">
        <div>
           <img class="w-10 h-10 rounded-full object-cover" src=${video.authors[0].profile_picture}/>
        </div>
         <div >
            <h2 class="font-bold">${video.title}</h2>
            <div class="flex items-center gap-2">
             <p class="text-gray-400">${video.authors[0].profile_name}</p>
             ${video.authors[0].verified === true ? ` <img class="w-5" src="https://img.icons8.com/?size=96&id=D9RtvkuOe31p&format=png"/>` : ""}   
            </div>
            
            <p><button onclick="loadVideoDetails('${video.video_id}')"  class=" btn bg-red-700 text-white btn-xs ">Details</button></p>
         </div>
    </div>
  </div>
        `

        videosContainer.append(card)
    })
}

const displayCategories = (categories) => {
    const categoriesContainer = document.getElementById("categories");
    categories.forEach(item => {
        // console.log(item)
        const buttonContainer = document.createElement("div");
        buttonContainer.innerHTML = `
           <button id="btn-${item.category_id}" onclick="loadCategoryVideos(${item.category_id})" class="btn category-btn">
             ${item.category}
           </button>
         `


        categoriesContainer.append(buttonContainer)
    });
}

document.getElementById("search-videos").addEventListener("keyup", (e)=>{
    loadVideos(e.target.value)
})

loadCategories();
loadVideos();