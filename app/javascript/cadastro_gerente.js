let currentSection = 1;
const totalSections = 5;
let services = [];
let barbers = [];
let products = [];
let isLoading = false;

const defaultConfig = {
    page_title: "BarberConnect",
    welcome_message: "Configure o perfil da sua barbearia"
};

// Data SDK Handler
const dataHandler = {
    onDataChanged(data) {
        // This is a creation form, so we don't need to display existing data
        console.log('Data updated:', data.length, 'profiles');
    }
};

// Element SDK Configuration
const elementConfig = {
    defaultConfig: defaultConfig,
    onConfigChange: async (config) => {
        const pageTitle = document.getElementById('page-title');
        const welcomeMessage = document.getElementById('welcome-message');

        if (pageTitle) {
            pageTitle.textContent = config.page_title || defaultConfig.page_title;
        }
        if (welcomeMessage) {
            welcomeMessage.textContent = config.welcome_message || defaultConfig.welcome_message;
        }
    },
    mapToCapabilities: (config) => ({
        recolorables: [],
        borderables: [],
        fontEditable: undefined,
        fontSizeable: undefined
    }),
    mapToEditPanelValues: (config) => new Map([
        ["page_title", config.page_title || defaultConfig.page_title],
        ["welcome_message", config.welcome_message || defaultConfig.welcome_message]
    ])
};

// Initialize SDKs
async function initializeApp() {
    try {
        if (window.dataSdk) {
            const initResult = await window.dataSdk.init(dataHandler);
            if (!initResult.isOk) {
                console.error('Failed to initialize data SDK');
            }
        }

        if (window.elementSdk) {
            await window.elementSdk.init(elementConfig);
        }
    } catch (error) {
        console.error('Failed to initialize app:', error);
    }
}

function handleProfilePhoto(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const reader = new FileReader();

        reader.onload = function(e) {
            const preview = document.getElementById('profile-photo-preview');
            preview.innerHTML = `
                        <img src="${e.target.result}" alt="Foto de perfil" class="w-24 h-24 rounded-full mx-auto object-cover mb-2">
                        <p class="text-sm">Foto selecionada: ${file.name}</p>
                    `;
        };

        reader.readAsDataURL(file);
        showNotification('Foto de perfil selecionada', 'success');
    }
}

function handleBarberPhoto(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const reader = new FileReader();

        reader.onload = function(e) {
            const preview = document.getElementById('barber-photo-preview');
            preview.innerHTML = `
                        <img src="${e.target.result}" alt="Foto do barbeiro" class="w-16 h-16 rounded-full mx-auto object-cover mb-2">
                        <p class="text-xs">Foto selecionada</p>
                    `;
        };

        reader.readAsDataURL(file);
        showNotification('Foto do barbeiro selecionada', 'success');
    }
}

function handleProductPhoto(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        const reader = new FileReader();

        reader.onload = function(e) {
            const preview = document.getElementById('product-photo-preview');
            preview.innerHTML = `
                        <img src="${e.target.result}" alt="Foto do produto" class="w-20 h-20 rounded-lg mx-auto object-cover mb-2">
                        <p class="text-sm">Foto selecionada: ${file.name}</p>
                    `;
        };

        reader.readAsDataURL(file);
        showNotification('Foto do produto selecionada', 'success');
    }
}

function validateSection(sectionNumber) {
    const section = document.getElementById(`section-${sectionNumber}`);
    if (!section) return false;

    // Pega apenas inputs e textareas visíveis na seção atual
    const fields = section.querySelectorAll("input, textarea");

    for (let field of fields) {
        // Ignora inputs escondidos (como input file escondido)
        if (field.type === "file") continue;

        // Remove campos opcionalmente vazios (ex: amenities)
        if (field.id === "amenities") continue;

        // Se estiver vazio, falha
        if (field.value.trim() === "") {
            showNotification("Preencha todos os campos obrigatórios", "error");
            return false;
        }
    }

    return true;
}


function prevSection() {
    if (currentSection > 1) {
        document.getElementById(`section-${currentSection}`).classList.remove('active');
        currentSection--;
        document.getElementById(`section-${currentSection}`).classList.add('active');
        updateStepIndicators();
    }
}

function updateStepIndicators() {
    const indicators = document.querySelectorAll('.step-indicator');
    indicators.forEach((indicator, index) => {
        indicator.classList.remove('active', 'completed');
        if (index + 1 === currentSection) {
            indicator.classList.add('active');
        } else if (index + 1 < currentSection) {
            indicator.classList.add('completed');
        }
    });
}

function addService() {
    const name = document.getElementById('service-name').value.trim();
    const description = document.getElementById('service-description').value.trim();
    const price = document.getElementById('service-price').value;

    if (!name || !description || !price) {
        showNotification('Preencha todos os campos do serviço', 'error');
        return;
    }

    const service = {
        id: Date.now().toString(),
        name,
        description,
        price: parseFloat(price)
    };

    services.push(service);
    renderServices();
    clearServiceForm();
    showNotification('Serviço adicionado com sucesso', 'success');
}

function renderServices() {
    const container = document.getElementById('services-list');
    container.innerHTML = services.map(service => `
                <div class="service-item p-4 rounded-lg flex justify-between items-center">
                    <div>
                        <h4 class="text-white font-semibold">${service.name}</h4>
                        <p class="text-slate-300 text-sm">${service.description}</p>
                        <p class="text-yellow-400 font-semibold">R$ ${service.price.toFixed(2)}</p>
                    </div>
                    <button onclick="removeService('${service.id}')" class="text-red-400 hover:text-red-300">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                    </button>
                </div>
            `).join('');
}

function removeService(id) {
    services = services.filter(service => service.id !== id);
    renderServices();
    showNotification('Serviço removido', 'success');
}

function clearServiceForm() {
    document.getElementById('service-name').value = '';
    document.getElementById('service-description').value = '';
    document.getElementById('service-price').value = '';
}

function addBarber() {
    const name = document.getElementById('barber-name').value.trim();

    if (!name) {
        showNotification('Digite o nome do barbeiro', 'error');
        return;
    }

    const barber = {
        id: Date.now().toString(),
        name
    };

    barbers.push(barber);
    renderBarbers();
    document.getElementById('barber-name').value = '';
    showNotification('Barbeiro adicionado com sucesso', 'success');
}

function renderBarbers() {
    const container = document.getElementById('barbers-list');
    container.innerHTML = barbers.map(barber => `
                <div class="barber-item p-4 rounded-lg text-center">
                    <div class="w-16 h-16 bg-slate-600 rounded-full mx-auto mb-3 flex items-center justify-center">
                        <svg class="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                        </svg>
                    </div>
                    <h4 class="text-white font-semibold">${barber.name}</h4>
                    <button onclick="removeBarber('${barber.id}')" class="text-red-400 hover:text-red-300 mt-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                    </button>
                </div>
            `).join('');
}

function removeBarber(id) {
    barbers = barbers.filter(barber => barber.id !== id);
    renderBarbers();
    showNotification('Barbeiro removido', 'success');
}

function addProduct() {
    const name = document.getElementById('product-name').value.trim();
    const description = document.getElementById('product-description').value.trim();
    const price = document.getElementById('product-price').value;

    if (!name || !description || !price) {
        showNotification('Preencha todos os campos do produto', 'error');
        return;
    }

    const product = {
        id: Date.now().toString(),
        name,
        description,
        price: parseFloat(price)
    };

    products.push(product);
    renderProducts();
    clearProductForm();
    showNotification('Produto adicionado com sucesso', 'success');
}

function renderProducts() {
    const container = document.getElementById('products-list');
    container.innerHTML = products.map(product => `
                <div class="product-item p-4 rounded-lg">
                    <div class="w-full h-32 bg-slate-600 rounded-lg mb-3 flex items-center justify-center">
                        <svg class="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                        </svg>
                    </div>
                    <h4 class="text-white font-semibold">${product.name}</h4>
                    <p class="text-slate-300 text-sm mb-2">${product.description}</p>
                    <div class="flex justify-between items-center">
                        <p class="text-yellow-400 font-semibold">R$ ${product.price.toFixed(2)}</p>
                        <button onclick="removeProduct('${product.id}')" class="text-red-400 hover:text-red-300">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            `).join('');
}

function removeProduct(id) {
    products = products.filter(product => product.id !== id);
    renderProducts();
    showNotification('Produto removido', 'success');
}

function clearProductForm() {
    document.getElementById('product-name').value = '';
    document.getElementById('product-description').value = '';
    document.getElementById('product-price').value = '';
}

async function saveProfile() {
    if (isLoading) return;

    const ownerName = document.getElementById('owner-name').value.trim();
    const barbershopName = document.getElementById('barbershop-name').value.trim();
    const description = document.getElementById('description').value.trim();
    const location = document.getElementById('location').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const openingHours = document.getElementById('opening-hours').value;
    const closingHours = document.getElementById('closing-hours').value;
    const minPrice = document.getElementById('min-price').value;
    const maxPrice = document.getElementById('max-price').value;
    const amenities = document.getElementById('amenities').value.trim();

    if (!ownerName || !barbershopName || !description || !location || !phone) {
        showNotification('Preencha todos os campos obrigatórios', 'error');
        return;
    }

    if (services.length === 0) {
        showNotification('Adicione pelo menos um serviço', 'error');
        return;
    }

    isLoading = true;
    const saveBtn = document.getElementById('save-btn');
    saveBtn.textContent = 'Salvando...';
    saveBtn.disabled = true;

    try {
        const profileData = {
            id: Date.now().toString(),
            barbershop_name: barbershopName,
            owner_name: ownerName,
            description: description,
            location: location,
            phone: phone,
            opening_hours: openingHours,
            closing_hours: closingHours,
            min_price: parseFloat(minPrice) || 0,
            max_price: parseFloat(maxPrice) || 0,
            amenities: amenities,
            created_at: new Date().toISOString()
        };

        if (window.dataSdk) {
            const result = await window.dataSdk.create(profileData);
            if (result.isOk) {
                showNotification('Perfil criado com sucesso!', 'success');
                setTimeout(() => {
                    resetForm();
                    window.location.href = '/home'; // 👈 redireciona após salvar
                }, 2000);
            } else {
                showNotification('Erro ao salvar perfil. Tente novamente.', 'error');
            }
        } else {
            showNotification('Perfil configurado com sucesso!', 'success');
            setTimeout(() => {
                resetForm();
                window.location.href = '/home1'; // 👈 redireciona também se não usar dataSdk
            }, 2000);
        }
    } catch (error) {
        showNotification('Erro ao salvar perfil. Tente novamente.', 'error');
    } finally {
        isLoading = false;
        saveBtn.textContent = 'Salvar Perfil';
        saveBtn.disabled = false;
    }
}


function resetForm() {
    // Reset all form fields
    document.querySelectorAll('input, textarea').forEach(input => {
        input.value = '';
    });

    // Reset arrays
    services = [];
    barbers = [];
    products = [];

    // Reset sections
    currentSection = 1;
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById('section-1').classList.add('active');

    // Reset step indicators
    updateStepIndicators();

    // Clear lists
    renderServices();
    renderBarbers();
    renderProducts();

    // Reset photo previews
    document.getElementById('profile-photo-preview').innerHTML = `
                <svg class="mx-auto h-12 w-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
                <p>Clique para adicionar foto de perfil</p>
            `;
    document.getElementById('barber-photo-preview').innerHTML = `
                <svg class="mx-auto h-8 w-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
                <p class="text-sm">Adicionar foto</p>
            `;
    document.getElementById('product-photo-preview').innerHTML = `
                <svg class="mx-auto h-10 w-10 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
                <p>Adicionar foto do produto</p>
            `;
}

function showNotification(message, type) {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notification-text');

    notificationText.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', initializeApp);
(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'99562a481139f63a',t:'MTc2MTYwOTc1NS4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();
