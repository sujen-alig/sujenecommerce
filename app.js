// Phone data from provided JSON
const phones = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        brand: "Apple",
        originalPrice: "₹1,34,900",
        discountedPrice: "₹1,199",
        discount: "99%",
        rating: 4.8,
        reviews: 1247,
        specs: ["A17 Pro Chip", "48+12+12 MP Camera", "12 MP TrueDepth", "6.7″ Super Retina XDR", "8 GB RAM", "4441 mAh"],
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300",
        features: ["5G Ready", "Face ID", "Wireless Charging", "Water Resistant"]
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        brand: "Samsung",
        originalPrice: "₹1,29,999",
        discountedPrice: "₹1,199",
        discount: "99%",
        rating: 4.7,
        reviews: 2156,
        specs: ["Snapdragon 8 Gen 3", "200+50+12+10 MP Camera", "12 MP Front", "6.8″ Dynamic AMOLED 2X", "12 GB RAM", "5000 mAh"],
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300",
        features: ["S Pen", "5G", "120Hz Display", "Fast Charging"]
    },
    {
        id: 3,
        name: "OnePlus 12 Pro",
        brand: "OnePlus",
        originalPrice: "₹64,999",
        discountedPrice: "₹1,199",
        discount: "98%",
        rating: 4.6,
        reviews: 892,
        specs: ["Snapdragon 8 Gen 3", "50+64+48 MP Camera", "32 MP Front", "6.82″ LTPO AMOLED", "16 GB RAM", "5400 mAh"],
        image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=300",
        features: ["Hasselblad Camera", "150W Charging", "5G", "OxygenOS 14"]
    },
    {
        id: 4,
        name: "Google Pixel 8 Pro",
        brand: "Google",
        originalPrice: "₹1,06,999",
        discountedPrice: "₹1,199",
        discount: "99%",
        rating: 4.5,
        reviews: 743,
        specs: ["Google Tensor G3", "50+48+48 MP Camera", "10.5 MP Front", "6.7″ LTPO OLED", "12 GB RAM", "5050 mAh"],
        image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=300",
        features: ["AI Photography", "Pure Android", "5G", "Wireless Charging"]
    },
    {
        id: 5,
        name: "Xiaomi 14 Pro",
        brand: "Xiaomi",
        originalPrice: "₹79,999",
        discountedPrice: "₹1,199",
        discount: "98%",
        rating: 4.4,
        reviews: 1534,
        specs: ["Snapdragon 8 Gen 3", "50+50+50 MP Camera", "32 MP Front", "6.73″ LTPO AMOLED", "12 GB RAM", "4880 mAh"],
        image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300",
        features: ["Leica Camera", "120W HyperCharge", "5G", "MIUI 14"]
    },
    {
        id: 6,
        name: "vivo X100 Pro",
        brand: "vivo",
        originalPrice: "₹89,999",
        discountedPrice: "₹1,199",
        discount: "98%",
        rating: 4.3,
        reviews: 689,
        specs: ["Dimensity 9300", "50+50+64 MP Camera", "32 MP Front", "6.78″ LTPO AMOLED", "16 GB RAM", "5400 mAh"],
        image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=300",
        features: ["Zeiss Optics", "120W FlashCharge", "5G", "Funtouch OS 14"]
    },
    {
        id: 7,
        name: "OPPO Find X7 Pro",
        brand: "OPPO",
        originalPrice: "₹99,999",
        discountedPrice: "₹1,199",
        discount: "99%",
        rating: 4.2,
        reviews: 456,
        specs: ["Snapdragon 8 Gen 3", "50+50+64 MP Camera", "32 MP Front", "6.82″ LTPO AMOLED", "16 GB RAM", "5000 mAh"],
        image: "https://images.unsplash.com/photo-1519223400710-6da9e1b777ea?w=300",
        features: ["Hasselblad Camera", "100W SuperVOOC", "5G", "ColorOS 14"]
    },
    {
        id: 8,
        name: "Realme GT 5 Pro",
        brand: "Realme",
        originalPrice: "₹54,999",
        discountedPrice: "₹1,199",
        discount: "98%",
        rating: 4.1,
        reviews: 1023,
        specs: ["Snapdragon 8 Gen 3", "50+8+2 MP Camera", "16 MP Front", "6.7″ AMOLED", "12 GB RAM", "5240 mAh"],
        image: "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=300",
        features: ["150W UltraDart", "5G", "realme UI 5.0", "Gaming Optimization"]
    }
];

// Fixed Razorpay Configuration
const razorpayConfig = {
    key: "rzp_test_1DP5mmOlF5G5ag",
    currency: "INR",
    amount: 119900,
    name: "Flipkart Electronics Store",
    description: "Premium Smartphone - Mega Sale",
    theme: {
        color: "#2874F0"
    },
    retry: {
        enabled: true,
        max_count: 3
    },
    modal: {
        backdropClose: false,
        escape: false,
        confirm_close: true
    }
};

// Payment Error Messages
const paymentErrors = {
    PAYMENT_FAILED: "Payment could not be processed. Please check your payment details and try again.",
    INVALID_ORDER_ID: "Invalid order. Please refresh the page and try again.",
    AUTHENTICATION_FAILED: "Payment authentication failed. Please verify your details.",
    INSUFFICIENT_FUNDS: "Insufficient funds in your account. Please try a different payment method.",
    EXPIRED_CARD: "Your card has expired. Please use a different card.",
    NETWORK_ERROR: "Network connection issue. Please check your internet and try again.",
    TIMEOUT_ERROR: "Payment timed out. Please try again.",
    BANK_DECLINED: "Your bank has declined this transaction. Please contact your bank.",
    INVALID_KEY: "Payment service configuration error. Please try again later.",
    ORDER_CREATION_FAILED: "Failed to create order. Please try again."
};

// Application state
let selectedPhone = null;
let userAddress = null;
let orderData = null;
let paymentData = null;
let isPaymentProcessing = false;
let paymentRetryCount = 0;

// Timer functionality
let countdownTimer = null;
let timeLeft = 12 * 60;

function startCountdown() {
    const timerElement = document.getElementById('countdown-timer');
    if (!timerElement) return;
    
    countdownTimer = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            clearInterval(countdownTimer);
            timerElement.textContent = "EXPIRED";
            timerElement.style.background = "#FF6164";
            showToast('error', 'Sale Expired', 'The sale timer has expired. Prices may have changed.');
        }
        
        timeLeft--;
    }, 1000);
}

// Page navigation with proper cleanup
function navigateToPage(pageClass) {
    console.log('Navigating to:', pageClass);
    
    hidePaymentError();
    
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.querySelector(`.${pageClass}`);
    if (targetPage) {
        targetPage.classList.add('active');
        console.log('Successfully navigated to:', pageClass);
        
        if (pageClass === 'payment-page') {
            enablePayButton();
        }
        
        // Clear form when navigating to address page
        if (pageClass === 'address-page') {
            clearAddressForm();
        }
    }
}

// FIXED: Clear address form to prevent data bleeding
function clearAddressForm() {
    const fields = ['fullName', 'phone', 'address', 'city', 'state', 'pincode'];
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(`${fieldId}-error`);
        
        if (field) {
            field.value = '';
            field.classList.remove('error');
        }
        
        if (errorElement) {
            errorElement.classList.remove('show');
            errorElement.textContent = '';
        }
    });
}

// Generate star rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '★';
    }
    if (hasHalfStar) {
        stars += '☆';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '☆';
    }
    return stars;
}

// FIXED: Enhanced buy now functionality with better error handling
function buyNow(phoneId) {
    console.log('Buy now clicked for phone ID:', phoneId);
    
    if (!phoneId || isNaN(phoneId)) {
        console.error('Invalid phone ID:', phoneId);
        showToast('error', 'Error', 'Invalid product selection. Please try again.');
        return;
    }
    
    selectedPhone = phones.find(phone => phone.id === parseInt(phoneId));
    
    if (selectedPhone) {
        console.log('Selected phone:', selectedPhone.name);
        
        // Reset state
        userAddress = null;
        orderData = null;
        paymentData = null;
        paymentRetryCount = 0;
        
        updateSelectedProductDisplay();
        navigateToPage('address-page');
        
        showToast('success', 'Product Selected', `${selectedPhone.name} added to your order`);
    } else {
        console.error('Phone not found with ID:', phoneId);
        showToast('error', 'Error', 'Failed to select product. Please try again.');
    }
}

// FIXED: Render products with consistent button handling
function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = phones.map(phone => `
        <div class="product-card" data-phone-id="${phone.id}">
            <img src="${phone.image}" alt="${phone.name}" class="product-image" 
                 onerror="this.src='https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300'">
            
            <div class="product-brand">${phone.brand}</div>
            <h3 class="product-name">${phone.name}</h3>
            
            <div class="product-rating">
                <span class="rating-stars">${generateStars(phone.rating)}</span>
                <span class="rating-text">${phone.rating} (${phone.reviews.toLocaleString()})</span>
            </div>
            
            <div class="product-specs">
                <div class="specs-list">
                    ${phone.specs.slice(0, 3).map(spec => `<span class="spec-tag">${spec}</span>`).join('')}
                </div>
            </div>
            
            <div class="product-features">
                <div class="features-list">
                    ${phone.features.slice(0, 2).map(feature => `<span class="feature-tag">✓ ${feature}</span>`).join('')}
                </div>
            </div>
            
            <div class="product-price">
                <div>
                    <span class="original-price">${phone.originalPrice}</span>
                    <span class="discounted-price">${phone.discountedPrice}</span>
                    <span class="discount-badge">${phone.discount} off</span>
                </div>
            </div>
            
            <button class="buy-btn" onclick="handleBuyClick(${phone.id})" data-phone-id="${phone.id}">
                🔥 Buy Now - Only ₹1,199
            </button>
        </div>
    `).join('');
    
    console.log('Products rendered with working buy buttons');
}

// FIXED: Separate function to handle buy clicks with better error handling
function handleBuyClick(phoneId) {
    try {
        console.log('Buy button clicked for phone ID:', phoneId);
        buyNow(phoneId);
    } catch (error) {
        console.error('Error in handleBuyClick:', error);
        showToast('error', 'Error', 'Failed to process your request. Please try again.');
    }
}

// Enhanced product display
function updateSelectedProductDisplay() {
    if (!selectedPhone) {
        console.error('No phone selected');
        return;
    }
    
    console.log('Updating display for:', selectedPhone.name);
    
    const productHTML = `
        <div class="selected-product-info">
            <img src="${selectedPhone.image}" alt="${selectedPhone.name}" class="selected-product-image" 
                 onerror="this.src='https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300'">
            <div class="selected-product-details">
                <h3>${selectedPhone.name}</h3>
                <div class="selected-product-price">₹1,199</div>
                <div style="color: #878787; font-size: 14px; margin-top: 8px;">
                    ${selectedPhone.specs.slice(0, 2).join(' • ')}
                </div>
                <div style="color: #388E3C; font-size: 12px; font-weight: bold; margin-top: 4px;">
                    ✓ ${selectedPhone.features.slice(0, 2).join(' ✓ ')}
                </div>
            </div>
        </div>
    `;
    
    // Update displays
    const displays = [
        'selected-product-address',
        'order-summary', 
        'order-details'
    ];
    
    displays.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            if (id === 'order-summary') {
                element.innerHTML = `
                    <h3>📋 Order Summary</h3>
                    ${productHTML}
                    <div style="border-top: 1px solid #e0e0e0; margin-top: 20px; padding-top: 16px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <span>Product Price:</span>
                            <span style="text-decoration: line-through; color: #878787;">${selectedPhone.originalPrice}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <span>Discounted Price:</span>
                            <span style="color: #388E3C; font-weight: bold;">₹1,199</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <span>Delivery Charges:</span>
                            <span style="color: #388E3C;">FREE</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 18px; border-top: 1px solid #e0e0e0; padding-top: 8px; color: #2874F0;">
                            <span>Total Amount:</span>
                            <span>₹1,199</span>
                        </div>
                    </div>
                `;
            } else if (id === 'order-details') {
                element.innerHTML = `
                    <h3>📦 Order Details</h3>
                    ${productHTML}
                    <div style="margin-top: 16px; padding: 16px; background: #f5f5f5; border-radius: 8px;">
                        <div><strong>Amount Paid:</strong> ₹1,199</div>
                        <div><strong>Payment Method:</strong> Razorpay Secure Payment</div>
                        <div><strong>Discount Applied:</strong> ${selectedPhone.discount} OFF</div>
                        <div><strong>Transaction Date:</strong> ${new Date().toLocaleDateString('en-IN')}</div>
                    </div>
                `;
            } else {
                element.innerHTML = productHTML;
            }
        }
    });
}

// FIXED: Enhanced form validation with better error handling
function validateField(fieldId, value, validationRules) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    if (!field || !errorElement) return false;
    
    // Clear previous errors
    field.classList.remove('error');
    errorElement.classList.remove('show');
    errorElement.textContent = '';
    
    // Apply validation rules
    for (const rule of validationRules) {
        if (!rule.test(value)) {
            field.classList.add('error');
            errorElement.textContent = rule.message;
            errorElement.classList.add('show');
            return false;
        }
    }
    
    return true;
}

// FIXED: Enhanced address form setup with better event handling
function setupAddressForm() {
    console.log('Setting up address form');
    
    const setupFormWhenReady = () => {
        const addressForm = document.getElementById('address-form');
        if (!addressForm) {
            setTimeout(setupFormWhenReady, 100);
            return;
        }
        
        console.log('Address form found, setting up validation and events');
        
        // Setup field validation with better event handling
        const fields = ['fullName', 'phone', 'address', 'city', 'state', 'pincode'];
        fields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) {
                // Clear error on focus
                field.addEventListener('focus', () => {
                    field.classList.remove('error');
                    const errorElement = document.getElementById(`${fieldId}-error`);
                    if (errorElement) {
                        errorElement.classList.remove('show');
                        errorElement.textContent = '';
                    }
                });
                
                // Validate on blur (but not too strictly)
                field.addEventListener('blur', () => {
                    if (field.value.trim().length > 0) {
                        validateAddressField(fieldId);
                    }
                });
                
                // Special handling for phone field
                if (fieldId === 'phone') {
                    field.addEventListener('input', (e) => {
                        // Only allow numbers
                        let value = e.target.value.replace(/\D/g, '');
                        // Limit to 10 digits
                        if (value.length > 10) {
                            value = value.slice(0, 10);
                        }
                        e.target.value = value;
                    });
                }
            }
        });
        
        // Setup form submission
        addressForm.addEventListener('submit', handleAddressSubmit);
    };
    
    setupFormWhenReady();
}

// FIXED: Improved field validation with less strict rules
function validateAddressField(fieldId) {
    const field = document.getElementById(fieldId);
    if (!field) return false;
    
    const value = field.value.trim();
    let validationRules = [];
    
    switch (fieldId) {
        case 'fullName':
            validationRules = [
                { test: (v) => v.length > 0, message: 'Full name is required' },
                { test: (v) => v.length >= 2, message: 'Name must be at least 2 characters' }
            ];
            break;
        case 'phone':
            validationRules = [
                { test: (v) => v.length > 0, message: 'Mobile number is required' },
                { test: (v) => /^[0-9]{10}$/.test(v), message: 'Enter 10-digit mobile number' }
            ];
            break;
        case 'address':
            validationRules = [
                { test: (v) => v.length > 0, message: 'Address is required' },
                { test: (v) => v.length >= 5, message: 'Please enter complete address' }
            ];
            break;
        case 'city':
            validationRules = [
                { test: (v) => v.length > 0, message: 'City is required' }
            ];
            break;
        case 'state':
            validationRules = [
                { test: (v) => v.length > 0, message: 'State is required' }
            ];
            break;
        case 'pincode':
            validationRules = [
                { test: (v) => v.length > 0, message: 'Pincode is required' },
                { test: (v) => /^[0-9]{6}$/.test(v), message: 'Enter 6-digit pincode' }
            ];
            break;
    }
    
    return validateField(fieldId, value, validationRules);
}

// FIXED: Better form submission handling
function handleAddressSubmit(e) {
    e.preventDefault();
    e.stopPropagation();
    
    console.log('Address form submitted');
    
    const fields = ['fullName', 'phone', 'address', 'city', 'state', 'pincode'];
    let isValid = true;
    const formData = {};
    
    // Collect and validate all fields
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            const value = field.value.trim();
            formData[fieldId] = value;
            
            if (!validateAddressField(fieldId)) {
                isValid = false;
            }
        } else {
            console.error(`Field ${fieldId} not found`);
            isValid = false;
        }
    });
    
    console.log('Form data collected:', formData);
    console.log('Form valid:', isValid);
    
    if (!isValid) {
        showToast('error', 'Validation Error', 'Please fill all fields correctly');
        return;
    }
    
    userAddress = formData;
    console.log('Address saved:', userAddress);
    
    updateSelectedProductDisplay();
    enablePayButton();
    navigateToPage('payment-page');
    
    showToast('success', 'Address Saved', 'Delivery address confirmed successfully');
}

// Enhanced payment setup
function setupPayment() {
    console.log('Setting up payment');
    
    const setupPaymentWhenReady = () => {
        const payNowBtn = document.getElementById('pay-now-btn');
        if (!payNowBtn) {
            setTimeout(setupPaymentWhenReady, 100);
            return;
        }
        
        payNowBtn.addEventListener('click', handlePaymentClick);
        
        const retryBtn = document.getElementById('retry-payment-btn');
        if (retryBtn) {
            retryBtn.addEventListener('click', handlePaymentRetry);
        }
    };
    
    setupPaymentWhenReady();
}

function enablePayButton() {
    const payNowBtn = document.getElementById('pay-now-btn');
    if (payNowBtn) {
        payNowBtn.disabled = false;
    }
}

function disablePayButton() {
    const payNowBtn = document.getElementById('pay-now-btn');
    if (payNowBtn) {
        payNowBtn.disabled = true;
    }
}

async function handlePaymentClick(e) {
    e.preventDefault();
    
    if (isPaymentProcessing) {
        showToast('warning', 'Payment in Progress', 'Please wait for the current payment to complete');
        return;
    }
    
    console.log('Pay now button clicked');
    
    if (!selectedPhone) {
        showToast('error', 'Error', 'No product selected');
        return;
    }
    
    if (!userAddress) {
        showToast('error', 'Error', 'Please complete the address form first');
        navigateToPage('address-page');
        return;
    }
    
    hidePaymentError();
    
    try {
        await processPayment();
    } catch (error) {
        console.error('Payment processing error:', error);
        handlePaymentError(error);
    }
}

async function processPayment() {
    isPaymentProcessing = true;
    disablePayButton();
    showLoadingWithSteps();
    
    try {
        // Step 1: Validate order
        updateLoadingStep(1);
        await sleep(1000);
        
        if (!razorpayConfig.key || !razorpayConfig.key.startsWith('rzp_test_')) {
            throw new Error('INVALID_KEY');
        }
        
        // Step 2: Create order
        updateLoadingStep(2);
        const order = await createRazorpayOrder();
        
        if (!order || !order.id) {
            throw new Error('ORDER_CREATION_FAILED');
        }
        
        // Step 3: Process payment
        updateLoadingStep(3);
        await sleep(500);
        
        const paymentOptions = {
            key: razorpayConfig.key,
            amount: razorpayConfig.amount,
            currency: razorpayConfig.currency,
            name: razorpayConfig.name,
            description: `${selectedPhone.name} - ${razorpayConfig.description}`,
            order_id: order.id,
            theme: razorpayConfig.theme,
            prefill: {
                name: userAddress.fullName,
                contact: userAddress.phone,
                email: 'customer@flipkart.com'
            },
            handler: function(response) {
                processPaymentSuccess(response, order);
            },
            modal: {
                ondismiss: function() {
                    handlePaymentDismiss();
                }
            },
            retry: razorpayConfig.retry
        };
        
        hideLoading();
        
        if (typeof Razorpay === 'undefined') {
            throw new Error('NETWORK_ERROR');
        }
        
        const rzp = new Razorpay(paymentOptions);
        
        rzp.on('payment.failed', function(response) {
            handleRazorpayError(response.error);
        });
        
        rzp.open();
        
    } catch (error) {
        hideLoading();
        handlePaymentError(error);
    }
}

async function createRazorpayOrder() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const orderId = 'order_' + Math.random().toString(36).substr(2, 9) + Date.now().toString().slice(-4);
                const order = {
                    id: orderId,
                    amount: razorpayConfig.amount,
                    currency: razorpayConfig.currency,
                    status: 'created'
                };
                
                console.log('Order created:', order);
                resolve(order);
            } catch (error) {
                reject(new Error('ORDER_CREATION_FAILED'));
            }
        }, 1000);
    });
}

function processPaymentSuccess(razorpayResponse, orderDetails) {
    console.log('Processing payment success');
    
    isPaymentProcessing = false;
    hideLoading();
    
    if (!razorpayResponse.razorpay_payment_id) {
        handlePaymentError(new Error('INVALID_RESPONSE'));
        return;
    }
    
    paymentData = {
        razorpay_payment_id: razorpayResponse.razorpay_payment_id,
        razorpay_order_id: razorpayResponse.razorpay_order_id || orderDetails.id,
        razorpay_signature: razorpayResponse.razorpay_signature || 'mock_signature_' + Date.now(),
        amount: orderDetails.amount,
        status: 'captured'
    };
    
    const currentDate = new Date();
    const deliveryDate = new Date(currentDate);
    deliveryDate.setDate(currentDate.getDate() + 5);
    
    orderData = {
        orderId: 'FLP' + Date.now().toString().slice(-8),
        phone: selectedPhone,
        address: userAddress,
        payment: paymentData,
        orderDate: currentDate,
        deliveryDate: deliveryDate,
        amount: 1199
    };
    
    updatePaymentSuccessInfo();
    updateDeliveryInfo();
    navigateToPage('confirmation-page');
    
    showToast('success', 'Payment Successful!', 'Your order has been confirmed and will be delivered soon');
}

function handlePaymentError(error) {
    console.error('Payment error:', error);
    
    isPaymentProcessing = false;
    hideLoading();
    enablePayButton();
    
    let errorMessage = paymentErrors.PAYMENT_FAILED;
    let errorType = 'PAYMENT_FAILED';
    
    if (error instanceof Error) {
        errorType = error.message;
    } else if (typeof error === 'string') {
        errorType = error;
    }
    
    if (paymentErrors[errorType]) {
        errorMessage = paymentErrors[errorType];
    }
    
    showPaymentError(errorMessage);
    showToast('error', 'Payment Failed', errorMessage);
}

function handleRazorpayError(error) {
    console.error('Razorpay error:', error);
    
    let errorType = 'PAYMENT_FAILED';
    
    if (error && error.code) {
        switch (error.code) {
            case 'BAD_REQUEST_ERROR':
                errorType = 'INVALID_ORDER_ID';
                break;
            case 'GATEWAY_ERROR':
                errorType = 'BANK_DECLINED';
                break;
            case 'NETWORK_ERROR':
                errorType = 'NETWORK_ERROR';
                break;
            case 'SERVER_ERROR':
                errorType = 'TIMEOUT_ERROR';
                break;
            default:
                errorType = 'PAYMENT_FAILED';
        }
    }
    
    handlePaymentError(errorType);
}

function handlePaymentDismiss() {
    console.log('Payment dismissed by user');
    isPaymentProcessing = false;
    hideLoading();
    enablePayButton();
    showToast('warning', 'Payment Cancelled', 'You can try again when ready');
}

function handlePaymentRetry() {
    console.log('Retrying payment');
    paymentRetryCount++;
    
    if (paymentRetryCount >= 3) {
        showToast('error', 'Too Many Attempts', 'Please refresh the page and try again');
        return;
    }
    
    hidePaymentError();
    handlePaymentClick({ preventDefault: () => {} });
}

function showPaymentError(message) {
    const errorElement = document.getElementById('payment-error');
    const errorText = document.getElementById('payment-error-text');
    
    if (errorElement && errorText) {
        errorText.textContent = message;
        errorElement.classList.remove('hidden');
        errorElement.classList.add('show');
    }
}

function hidePaymentError() {
    const errorElement = document.getElementById('payment-error');
    if (errorElement) {
        errorElement.classList.add('hidden');
        errorElement.classList.remove('show');
    }
}

function showLoadingWithSteps() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.classList.add('active');
        
        document.querySelectorAll('.step').forEach(step => {
            step.classList.remove('active');
        });
    }
}

function updateLoadingStep(stepNumber) {
    const step = document.getElementById(`step-${stepNumber}`);
    if (step) {
        document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
        step.classList.add('active');
    }
}

function hideLoading() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.classList.remove('active');
    }
}

function updatePaymentSuccessInfo() {
    const paymentSuccessInfo = document.getElementById('payment-success-info');
    
    if (paymentSuccessInfo && paymentData) {
        paymentSuccessInfo.innerHTML = `
            <h3>🎉 Payment Successful!</h3>
            <div style="text-align: left; margin-top: 16px;">
                <div style="margin-bottom: 8px;"><strong>Transaction ID:</strong> ${paymentData.razorpay_payment_id}</div>
                <div style="margin-bottom: 8px;"><strong>Order ID:</strong> ${paymentData.razorpay_order_id}</div>
                <div style="margin-bottom: 8px;"><strong>Amount Deducted:</strong> ₹1,199</div>
                <div style="margin-bottom: 8px;"><strong>Payment Status:</strong> <span style="color: #388E3C;">✓ Confirmed</span></div>
                <div style="margin-bottom: 8px;"><strong>Payment Method:</strong> Razorpay Secure Gateway</div>
                <div style="font-size: 12px; color: #878787; margin-top: 12px;">
                    Your payment has been securely processed and the amount has been deducted from your account.
                </div>
            </div>
        `;
    }
}

function updateDeliveryInfo() {
    const deliveryDateElement = document.getElementById('delivery-date');
    const orderIdElement = document.getElementById('order-id');
    
    if (deliveryDateElement && orderData) {
        const deliveryDateStr = orderData.deliveryDate.toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        deliveryDateElement.innerHTML = `
            <strong>📦 Expected Delivery:</strong><br>
            <span style="color: #388E3C; font-size: 18px;">${deliveryDateStr}</span><br>
            <small style="color: #878787;">Your order will be delivered within 5 working days</small>
        `;
    }
    
    if (orderIdElement && orderData) {
        orderIdElement.textContent = orderData.orderId;
    }
}

function showToast(type, title, message) {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const iconMap = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    toast.innerHTML = `
        <div class="toast-content">
            <div class="toast-icon">${iconMap[type] || 'ℹ️'}</div>
            <div class="toast-message">
                <div class="toast-title">${title}</div>
                <div class="toast-text">${message}</div>
            </div>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 5000);
}

function setupSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (!searchInput || !searchBtn) return;
    
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const productCards = document.querySelectorAll('.product-card');
        let visibleCount = 0;
        
        productCards.forEach(card => {
            const productName = card.querySelector('.product-name').textContent.toLowerCase();
            const productBrand = card.querySelector('.product-brand').textContent.toLowerCase();
            
            const isVisible = searchTerm === '' || 
                            productName.includes(searchTerm) || 
                            productBrand.includes(searchTerm);
            
            card.style.display = isVisible ? 'block' : 'none';
            if (isVisible) visibleCount++;
        });
        
        if (searchTerm && visibleCount === 0) {
            showToast('info', 'No Results', 'No products found matching your search');
        }
    }
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    searchInput.addEventListener('input', performSearch);
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function initApp() {
    console.log('Initializing Flipkart application...');
    
    try {
        renderProducts();
        startCountdown();
        setupAddressForm();
        setupPayment();
        setupSearch();
        
        setTimeout(() => {
            showToast('info', 'Welcome to Flipkart!', 'Get amazing deals on premium smartphones');
        }, 1000);
        
        console.log('Application initialized successfully');
    } catch (error) {
        console.error('Error initializing application:', error);
        showToast('error', 'Initialization Error', 'Failed to load application. Please refresh the page.');
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', initApp);

window.addEventListener('beforeunload', function() {
    if (countdownTimer) {
        clearInterval(countdownTimer);
    }
});

window.addEventListener('beforeunload', function(e) {
    if (isPaymentProcessing) {
        e.preventDefault();
        e.returnValue = 'Payment is in progress. Are you sure you want to leave?';
        return e.returnValue;
    }
});

// FIXED: Global functions with proper error handling
window.navigateToPage = navigateToPage;
window.buyNow = buyNow;
window.handleBuyClick = handleBuyClick;

window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    showToast('error', 'Application Error', 'An unexpected error occurred. Please refresh the page.');
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
    showToast('error', 'System Error', 'A system error occurred. Please try again.');
});

console.log('Flipkart application script loaded successfully');