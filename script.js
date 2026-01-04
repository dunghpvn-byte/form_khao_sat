document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('khaoSatForm');
    const submitBtn = document.getElementById('submitBtn');
    const toast = document.getElementById('toast');

    // Default to current time for 'thoi_gian_khao_sat'
    const now = new Date();
    // Format: YYYY-MM-DDThh:mm
    const nowString = new Date(now.getTime() - (now.getTimezoneOffset() * 60000)).toISOString().slice(0, 16);
    document.getElementById('thoi_gian_khao_sat').value = nowString;


    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Disable button and show spinner
        setLoading(true);

        // Collect form data
        const formData = new FormData(form);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });

        // AppSheet Configuration
        const YOUR_APPSHEET_ACCESS_KEY = "V2-Hn0nV-w8JCO-poUwo-3gamv-ivNeT-P5IVb-Z3Zs4-MMjbz";
        const YOUR_APP_ID = "7874ba04-34d6-4f9e-9624-438723e0c8ee";
        const table = "data";
        
        // Construct Payload
        // Note: AppSheet expects an Array of rows for the "Rows" property when adding.
        const newRecord = [data]; 

        const appsheetUrl = `https://www.appsheet.com/api/v2/apps/${YOUR_APP_ID}/tables/${table}/Action`;
        
        const payload = {
            Action: 'Add',
            Properties: {
               Locale: 'en-US',
               // Timezone: 'Asia/Ho_Chi_Minh' // Optional: Good practice to include
            },
            Rows: newRecord
        };

        const options = {
            method: 'POST',
            headers: {
                'ApplicationAccessKey': YOUR_APPSHEET_ACCESS_KEY,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        };

        // Send Request
        fetch(appsheetUrl, options)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(result => {
                console.log("Success:", result);
                showToast("Gửi thông tin thành công!", "success");
                form.reset();
                // Reset time
                document.getElementById('thoi_gian_khao_sat').value = nowString;
            })
            .catch(error => {
                console.error("Error:", error);
                showToast("Có lỗi xảy ra. Vui lòng thử lại!", "error");
            })
            .finally(() => {
                setLoading(false);
            });
    });

    function setLoading(isLoading) {
        if (isLoading) {
            submitBtn.disabled = true;
            submitBtn.classList.add('loading');
            submitBtn.querySelector('span').textContent = 'Đang gửi...';
        } else {
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
            submitBtn.querySelector('span').textContent = 'Gửi thông tin';
        }
    }

    function showToast(message, type) {
        toast.textContent = message;
        toast.className = `toast show ${type}`;
        
        setTimeout(() => {
            toast.className = 'toast';
        }, 3000);
    }
});
