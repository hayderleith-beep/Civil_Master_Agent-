/*
   Civil Master Agent — Interactive Demo & Page Controller
   Vanilla JavaScript | Mock Terminal Simulation
*/

document.addEventListener('DOMContentLoaded', () => {
  // Demo Simulation Setup
  const tabs = document.querySelectorAll('.demo-tab');
  const logsContainer = document.getElementById('terminal-logs');
  const runBtn = document.getElementById('run-demo-btn');
  const inputSpan1 = document.getElementById('input-param-1');
  const inputSpan2 = document.getElementById('input-param-2');
  
  let activeTab = 'rc-beam';
  let isSimulating = false;

  const tabData = {
    'rc-beam': {
      inputs: ['Span: 6.0 m', 'Load: Mu = 180 kN·m'],
      logs: [
        { text: '>> Booting Deterministic Design Kernel: [RC_BEAM_COMPILER]', type: 'info' },
        { text: '>> Parsing structural parameters: width = 300 mm, depth = 600 mm, cover = 40 mm', type: 'info' },
        { text: '>> Verifying loading specifications: Factored Moment Mu = 180.0 kN·m', type: 'info' },
        { text: '>> Running code checks against: ACI 318-19 §9.6.1.2 (Minimum Steel)', type: 'info' },
        { text: '>> Calculated As,min = 378.0 mm² | Minimum steel check: PASSED', type: 'success' },
        { text: '>> Executing flexural analysis: target ρ = 0.0062', type: 'info' },
        { text: '>> Required tension reinforcement area: As = 942.5 mm²', type: 'info' },
        { text: '>> Optimizing bar layout... Selected: 4 Φ 18 mm (As,provided = 1017.9 mm²)', type: 'success' },
        { text: '>> Serviceability limits check (deflection and crack width): PASSED', type: 'success' },
        { text: '>> Generating BIM reinforcement schedules and quantities... Done.', type: 'info' },
        { text: '>> Design checks completed successfully. Status: [VERIFIED]', type: 'success' }
      ]
    },
    'pile-cap': {
      inputs: ['Piles: 4 x Φ 600', 'Load: Pu = 2800 kN'],
      logs: [
        { text: '>> Booting Deterministic Design Kernel: [DEEP_FOUNDATION_COMPILER]', type: 'info' },
        { text: '>> Ingesting structural loads: Pu = 2800.0 kN, Mu = 120.0 kN·m', type: 'info' },
        { text: '>> Configuring pile cap dimensions: 2.4 m x 2.4 m x 1.0 m depth', type: 'info' },
        { text: '>> Running code checks against: Eurocode 2 §6.4 & Eurocode 7', type: 'info' },
        { text: '>> Calculating individual pile loads: P_max = 730 kN < Pile capacity (850 kN): PASSED', type: 'success' },
        { text: '>> Performing strut-and-tie force distribution modeling...', type: 'info' },
        { text: '>> Punching shear resistance check at d and 2d: Vrd,c = 1450 kN > VEd = 980 kN: PASSED', type: 'success' },
        { text: '>> Steel design: Required flexural reinforcement As = 1850 mm² (Bottom grid)', type: 'info' },
        { text: '>> Selected layout: 10 Φ 16 mm @ 200 mm c/c (As,provided = 2010 mm²)', type: 'success' },
        { text: '>> Foundation verification completed. Status: [VERIFIED]', type: 'success' }
      ]
    },
    'steel-joint': {
      inputs: ['Bolts: 6 x A325 M20', 'Shear: Vu = 150 kN'],
      logs: [
        { text: '>> Booting Deterministic Design Kernel: [STEEL_CONNECTION_COMPILER]', type: 'info' },
        { text: '>> Resolving connection geometry: Web plate splices, bolt pitch = 70 mm', type: 'info' },
        { text: '>> Factored shear force ingested: Vu = 150.0 kN', type: 'info' },
        { text: '>> Running code checks against: AISC 360-16 Chapter J (Bolts/Plates)', type: 'info' },
        { text: '>> Bolt shear capacity check: φRn = 244.2 kN > Vu: PASSED', type: 'success' },
        { text: '>> Plate bearing capacity at bolt holes check: φRn = 328.0 kN > Vu: PASSED', type: 'success' },
        { text: '>> Block shear rupture check (AISC Eq. J4-5): φRn = 198.5 kN > Vu: PASSED', type: 'success' },
        { text: '>> Joint stiffness and rotation criteria verification: Rigid/Simple split: PASSED', type: 'success' },
        { text: '>> Connection layout verified. Status: [VERIFIED]', type: 'success' }
      ]
    }
  };

  // Tab switching
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      if (isSimulating) return;
      
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      activeTab = tab.getAttribute('data-tab');
      updateInputs();
      clearTerminal();
    });
  });

  function updateInputs() {
    const data = tabData[activeTab];
    inputSpan1.textContent = data.inputs[0];
    inputSpan2.textContent = data.inputs[1];
  }

  function clearTerminal() {
    logsContainer.innerHTML = '<div class="log-line log-info">>> Ready. Select parameters and click "Run Validation".</div>';
  }

  // Running simulation
  runBtn.addEventListener('click', () => {
    if (isSimulating) return;
    
    isSimulating = true;
    runBtn.disabled = true;
    logsContainer.innerHTML = '';
    
    const logs = tabData[activeTab].logs;
    let index = 0;
    
    function printNextLine() {
      if (index < logs.length) {
        const log = logs[index];
        const logLine = document.createElement('div');
        logLine.className = `log-line log-${log.type}`;
        logLine.textContent = log.text;
        
        logsContainer.appendChild(logLine);
        logsContainer.scrollTop = logsContainer.scrollHeight;
        
        index++;
        
        // Dynamic interval to simulate computing speed
        const baseDelay = 300;
        const randomDelay = Math.random() * 250;
        setTimeout(printNextLine, baseDelay + randomDelay);
      } else {
        isSimulating = false;
        runBtn.disabled = false;
      }
    }
    
    printNextLine();
  });

  // Contact Form Handling (Simulated with visual feedback)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Sending Message...';
      submitBtn.disabled = true;
      
      // Simulate API post
      setTimeout(() => {
        submitBtn.textContent = 'Message Sent Successfully!';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        contactForm.reset();
        
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
          submitBtn.style.background = '';
        }, 3000);
      }, 1500);
    });
  }

  // Privacy and Terms Modal Handler
  const showModal = (title, contentText) => {
    const modalOverlay = document.createElement('div');
    modalOverlay.style.position = 'fixed';
    modalOverlay.style.top = '0';
    modalOverlay.style.left = '0';
    modalOverlay.style.width = '100%';
    modalOverlay.style.height = '100%';
    modalOverlay.style.backgroundColor = 'rgba(11, 15, 25, 0.9)';
    modalOverlay.style.backdropFilter = 'blur(8px)';
    modalOverlay.style.zIndex = '1000';
    modalOverlay.style.display = 'flex';
    modalOverlay.style.alignItems = 'center';
    modalOverlay.style.justifyContent = 'center';
    modalOverlay.style.padding = '2rem';
    modalOverlay.style.opacity = '0';
    modalOverlay.style.transition = 'opacity 0.3s ease';

    const modalContent = document.createElement('div');
    modalContent.style.backgroundColor = '#0e1424';
    modalContent.style.border = '1px solid rgba(255, 255, 255, 0.08)';
    modalContent.style.borderRadius = '14px';
    modalContent.style.padding = '2.5rem';
    modalContent.style.maxWidth = '600px';
    modalContent.style.width = '100%';
    modalContent.style.boxShadow = '0 20px 50px rgba(0,0,0,0.5)';
    modalContent.style.position = 'relative';
    modalContent.style.transform = 'scale(0.9)';
    modalContent.style.transition = 'transform 0.3s ease';

    modalContent.innerHTML = `
      <h3 style="font-size: 1.8rem; margin-bottom: 1.5rem; color: #fff; font-family: 'Outfit', sans-serif;">${title}</h3>
      <div style="color: #cbd5e1; font-size: 0.95rem; line-height: 1.6; max-height: 350px; overflow-y: auto; margin-bottom: 2rem;">
        ${contentText}
      </div>
      <button style="background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%); color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 6px; font-weight: 600; cursor: pointer; float: right; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);" class="close-modal-btn">Close</button>
    `;

    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);

    // Fade in
    setTimeout(() => {
      modalOverlay.style.opacity = '1';
      modalContent.style.transform = 'scale(1)';
    }, 10);

    const closeModal = () => {
      modalOverlay.style.opacity = '0';
      modalContent.style.transform = 'scale(0.9)';
      setTimeout(() => {
        document.body.removeChild(modalOverlay);
      }, 300);
    };

    modalOverlay.querySelector('.close-modal-btn').addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  };

  const privacyText = `
    <p style="margin-bottom: 1rem;">At Civil Master Agent, accessible from haydercivilmasteragent.me, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Civil Master Agent and how we use it.</p>
    <h4 style="margin-top: 1rem; margin-bottom: 0.5rem; color: #fff;">Information We Collect</h4>
    <p style="margin-bottom: 1rem;">The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.</p>
    <p style="margin-bottom: 1rem;">If you contact us directly via our request form, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide.</p>
    <h4 style="margin-top: 1rem; margin-bottom: 0.5rem; color: #fff;">GDPR Data Protection Rights</h4>
    <p style="margin-bottom: 1rem;">We want to make sure you are fully aware of all of your data protection rights. Every user is entitled to the following: The right to access, the right to rectification, the right to erasure, the right to restrict processing, and the right to object to processing.</p>
  `;

  const termsText = `
    <p style="margin-bottom: 1rem;">Welcome to Civil Master Agent!</p>
    <p style="margin-bottom: 1rem;">These terms and conditions outline the rules and regulations for the use of Civil Master Agent's Website, located at haydercivilmasteragent.me.</p>
    <p style="margin-bottom: 1rem;">By accessing this website we assume you accept these terms and conditions. Do not continue to use Civil Master Agent if you do not agree to take all of the terms and conditions stated on this page.</p>
    <h4 style="margin-top: 1rem; margin-bottom: 0.5rem; color: #fff;">License</h4>
    <p style="margin-bottom: 1rem;">Unless otherwise stated, Civil Master Agent and/or its licensors own the intellectual property rights for all material on Civil Master Agent. All intellectual property rights are reserved. You must not: Republish material, sell, rent or sub-license material, or reproduce/duplicate material from Civil Master Agent.</p>
    <h4 style="margin-top: 1rem; margin-bottom: 0.5rem; color: #fff;">Disclaimer</h4>
    <p style="margin-bottom: 1rem;">To the maximum extent permitted by applicable law, we exclude all representations, warranties and conditions relating to our website and the use of this website. Nothing in this disclaimer will: limit or exclude our or your liability for death or personal injury, or limit or exclude our or your liability for fraud or fraudulent misrepresentation.</p>
  `;

  document.querySelector('a[href="#privacy"]').addEventListener('click', (e) => {
    e.preventDefault();
    showModal('Privacy Policy', privacyText);
  });

  document.querySelector('a[href="#terms"]').addEventListener('click', (e) => {
    e.preventDefault();
    showModal('Terms of Service', termsText);
  });

  // Initialize
  updateInputs();
  clearTerminal();
});
