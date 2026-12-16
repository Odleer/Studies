const resumeModal = document.getElementById('resume-modal');
const openResumeBtn = document.getElementById('open-resume');
const closeResumeBtn = document.getElementById('close-resume');

if (resumeModal && openResumeBtn && closeResumeBtn) 
{
  openResumeBtn.addEventListener('click', () => 
  {
    resumeModal.showModal();
  });

  closeResumeBtn.addEventListener('click', () => 
  {
    resumeModal.close();
  });

  resumeModal.addEventListener('click', (e) => 
  {
    if (e.target === resumeModal) 
    {
      resumeModal.close();
    }
  });
}
