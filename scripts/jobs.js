// const jobSearchBar = document.getElementById('job_search_bar');
// let jobData = null;
// const jobType = document.getElementById('job_type');
// const userCountry = document.getElementById('user_country');

// function findJobs(userQuery) {
//  const userCountry =   handleUserCountry() || 'us';
//  const userJobType = handleJobType() || 'all';
//  const query = 'developer jobs in chicago';
//  const datePosted = 'all';

//   fetch(`https://jsearch.p.rapidapi.com/search?query=${userQuery}%20jobs%20in%20chicago&page=1&num_pages=1&country=${userCountry}&date_posted=${datePosted}`, {
//     method: 'GET',
//     headers: {
//       'x-rapidapi-host': 'jsearch.p.rapidapi.com',
//       'x-rapidapi-key': '860349d538msh412b03ee94d1464p1517b4jsnc4f15d7787ac'
//     }
//   })
//   .then(promise => {
//     if (!promise.ok) {
//       throw new Error('The promise was not ok');
//     }
//     return promise.json();
//   })
//   .then(data => {
//     console.log('Searched jobs:', data);
//     // console.log('job data', jobData);
//     // jobData = data;
//     renderJobs(data.data);
    
//   })
//   .catch(err => {
//     console.error('Error fetching data:', err);
//   });
// }

async function handleSubmit(e) {
  e.preventDefault()
  console.log(e.currentTarget)
  const formData = new FormData(e.currentTarget)
  // console.log('formData',formData);
  const query = formData.get('query')
  const industry = formData.get('industry')
  const userCountry = formData.get('location') || 'us'
  const datePosted = formData.get('datePosted') || 'all'
  const jobType = formData.get('jobType')
  const sortBy = formData.get('sortBy')

  try {
    // const response = await fetch(`https://jsearch.p.rapidapi.com/search?query=${query}%20jobs%20in%20chicago&page=1&num_pages=1&country=${userCountry}&date_posted=${datePosted}`, {
    const response = await fetch(`https://68eeaf62b06cc802829b10c4.mockapi.io/api/jobverse`, {
    method: 'GET',
    headers: {
      'x-rapidapi-host': 'jsearch.p.rapidapi.com',
      'x-rapidapi-key': '860349d538msh412b03ee94d1464p1517b4jsnc4f15d7787ac'
    }
  })

    if (response.status === 429) {
      throw new Error('Rate limit exceeded. Please wait and try again later.');
    }

    if (!response.ok) {
      throw new Error('Network response was not ok')
    }

    const data = await response.json()
    console.log(data)
    renderJobs(data.data);

  } catch (error) {
    console.error('There has been a problem with your fetch operation:', error)
  }
}

// jobSearchBar.addEventListener('keydown', (e) => {
//   if(e.key === 'Enter'){
//     e.preventDefault();
//     console.log('a prompt is being made')

//     // findJobs()
//     handleUserQuery(e.target.value.toLowerCase().trim());
//   }
//   // console.log(e)

//   // findJobs(jobSearchBar.value);

// });

// const handleUserQuery = (userQuery) => {
//   findJobs(userQuery);
//   return userQuery;
// }

function renderJobs(jobData){
  const jobsContainer = document.getElementById('jobsContainer');
  const jobCardsHTML = jobData.map(j => 
  `
    <div class="job-card">
      <div>
        <div class="job-posted-at">${j.job_posted_at}</div>
          <div> Save icon</div>
      </div>
      <div>
        <div> <img src="${j.employer_logo}"/></div>
        <h2 class="job-title">${j.job_title}</h2>
        <p class="employer-name">${j.employer_name}</p>
      </div>
      <div>
        <div> 
          <img src=""/>icon goes here
          <p>job sector goes here</p>
        </div>
         <div>
           <img src=""/>clock icon goes here
            <p class="employment-type">${j.job_employment_type}</p>
         </div>
         <div>
           <img src=""/>wallet icon goes here
           <p class="salary">${j.job_min_salary} - ${j.job_max_salary}</p>
         </div>
         <div>
           <img src=""/>location icon goes here
           
         </div>
      </div>
      <p class="location">${j.job_state},${j.job_country}</p>
      <button onClick="viewDetails('${j.job_id}')" class="details-btn" id="details_btn">View Details</button>
    </div>`
  ).join("")

  jobsContainer.innerHTML = jobCardsHTML;
}

// find out more info about the job
function viewDetails(jobId) {
  console.log('view details button was clicked');
}
// const viewDetailsBtn = document.getElementById('details_btn');
// viewDetailsBtn.addEventListener('click', () => 
//   console.log('view details button was clicked')
// );

     {/* <div class="job-card"> */}
       {/* <h2 class="job-title"v>Backend Engineer</h2> */}
       {/* <p class="company">Code Labs</p> */}
       {/* <p class="location">Lagos, Nigeria</p> */}
       {/* <p class="salary">₦3,000,000/year</p> */}
       {/* <button class="details-btn">View Details</button> */}
     {/* </div> */}


// finds match to based on user location
// if(userCountry.value.length === 0){
  // userCountry.addEventListener('keydown',(e) => {
  //   if(e.target.value.length === 2){
  //     console.log('valid country code');
  //     if(e.key === 'Enter'){
  //       console.log('selected user location',e.target.value);
  //       handleUserCountry(e.target.value.toLowerCase().trim());
  //     }
  //   }
  // });
// }else{
//   userCountry.value = 'us';
// }

// const handleUserCountry = (userCountry) => {
//   return userCountry;
// }

// finds match to job type
// jobType.addEventListener('change', (e) => {
//   console.log('job type selected', e.target.value);
//   handleJobType(e.target.value);
// });

// const handleJobType = (userJobType) => {
//   return userJobType;
// }