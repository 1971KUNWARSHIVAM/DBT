
        /**
         * Function to handle the check status button click.
         * It shows a message box and redirects the user to the official UIDAI portal.
         */
        function checkStatus() {
            const messageBox = document.getElementById('statusMessage');
            // Show the confirmation message (Bootstrap utility: d-none -> d-block)
            messageBox.classList.remove('d-none');
            messageBox.classList.add('d-block');
            
            // The official URL for Aadhaar-Bank Linking Status Check (UIDAI/NPCI Mapper)
            const officialUrl = 'https://portal.uidai.gov.in/bank-mapper/login.action';
            
            // Allow the user to read the confirmation message before redirecting
            setTimeout(() => {
                // Open the official link in a new tab for security and user convenience
                window.open(officialUrl, '_blank'); 
            }, 1500);

        }