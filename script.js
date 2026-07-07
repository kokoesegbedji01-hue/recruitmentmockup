const jobs=[
{title:'Investment Analyst',company:'Company 1',location:'New York, NY',type:'Full-time',sector:'Acquisitions',posted:'May 28, 2025',logo:'COMPANY\n1',tone:''},
{title:'Acquisitions Analyst',company:'Company 2',location:'Los Angeles, CA',type:'Full-time',sector:'Acquisitions',posted:'May 27, 2025',logo:'COMPANY\n2',tone:''},
{title:'Development Analyst',company:'Company 3',location:'Miami, FL',type:'Full-time',sector:'Development',posted:'May 25, 2025',logo:'COMPANY\n3',tone:'light'},
{title:'Asset Management Associate',company:'Company 4',location:'Chicago, IL',type:'Full-time',sector:'Asset Management',posted:'May 20, 2025',logo:'COMPANY\n4',tone:'green'},
{title:'Real Estate Debt Analyst',company:'Company 5',location:'Dallas, TX',type:'Full-time',sector:'Lending',posted:'May 18, 2025',logo:'COMPANY\n5',tone:''},
{title:'Capital Markets Summer Analyst',company:'Company 6',location:'New York, NY',type:'Internship',sector:'Capital Markets',posted:'May 16, 2025',logo:'COMPANY\n6',tone:'light'},
{title:'Brokerage Research Intern',company:'Company 7',location:'Chicago, IL',type:'Internship',sector:'Brokerage',posted:'May 12, 2025',logo:'COMPANY\n7',tone:'green'},
{title:'Portfolio Management Analyst',company:'Company 8',location:'Los Angeles, CA',type:'Full-time',sector:'Asset Management',posted:'May 10, 2025',logo:'COMPANY\n8',tone:''}
];
function renderJobs(){
 const list=document.getElementById('jobList'); if(!list) return;
 const q=(document.getElementById('searchInput').value||'').toLowerCase();
 const loc=document.getElementById('locationFilter').value;
 const type=document.getElementById('typeFilter').value;
 const sector=document.getElementById('sectorFilter').value;
 const filtered=jobs.filter(j=>(!q||[j.title,j.company,j.location,j.sector].join(' ').toLowerCase().includes(q))&&(!loc||j.location===loc)&&(!type||j.type===type)&&(!sector||j.sector===sector));
 document.getElementById('count').textContent=filtered.length;
 list.innerHTML=filtered.map(j=>`<article class="job-card"><div class="company-logo ${j.tone}">${j.logo.replace('\\n','<br>')}</div><div><h3>${j.title}</h3><p class="company">${j.company}</p><div class="meta"><span>⌖ &nbsp; ${j.location}</span><span>◷ &nbsp; ${j.type}</span><span>▱ &nbsp; ${j.sector}</span></div></div><div><p class="posted">Posted ${j.posted}</p><a class="apply" href="#" target="_blank">Apply on Company Site ↗</a></div></article>`).join('') || '<p>No opportunities match your filters.</p>';
}
['searchInput','locationFilter','typeFilter','sectorFilter'].forEach(id=>{const el=document.getElementById(id); if(el) el.addEventListener('input',renderJobs)});
const searchBtn=document.getElementById('searchBtn'); if(searchBtn) searchBtn.addEventListener('click',renderJobs);
const clear=document.getElementById('clearFilters'); if(clear) clear.addEventListener('click',()=>{['searchInput','locationFilter','typeFilter','sectorFilter'].forEach(id=>document.getElementById(id).value='');renderJobs();});
renderJobs();
const form=document.getElementById('jobForm'); if(form) form.addEventListener('submit',e=>{e.preventDefault();document.getElementById('successMsg').style.display='block';form.scrollIntoView({behavior:'smooth'});});
