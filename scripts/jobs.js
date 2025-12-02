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
    const response = await fetch(`https://68eeaf62b06cc802829b10c4.mockapi.io/api/jobverse`, {
  })

    if (response.status === 429) {
      throw new Error('Rate limit exceeded. Please wait and try again later.');
    }

    if (!response.ok) {
      throw new Error('Network response was not ok')
    }

    const data = await response.json()
    console.log('fetched data',data)
    renderJobs(data);

  } catch (error) {
    console.error('There has been a problem with your fetch operation:', error)
  }
}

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