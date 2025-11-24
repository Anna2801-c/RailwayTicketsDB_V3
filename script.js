// ====================== "Таблиці" як у нашій БД ======================

// Станції (Stations)
const stations = [
    { StationID: 1, StationName: "Полтава" },
    { StationID: 2, StationName: "Київ" },
    { StationID: 3, StationName: "Львів" },
    { StationID: 4, StationName: "Одеса" }
];

// Рейси (Trips) – спрощено, але по структурі як у БД
const trips = [
    {
        TripID: 1,
        TrainID: 1,
        TrainNumber: "712",
        FromStationID: 1,
        ToStationID: 2,
        DepartureDateTime: "2025-11-20T10:20:00",
        ArrivalDateTime:   "2025-11-20T14:00:00",
        BasePrice: 320.00,
        TrainCategory: "Міжміський",
        RouteType: "Прямий"
    },
    {
        TripID: 2,
        TrainID: 2,
        TrainNumber: "41",
        FromStationID: 1,
        ToStationID: 3,
        DepartureDateTime: "2025-11-20T18:50:00",
        ArrivalDateTime:   "2025-11-21T08:10:00",
        BasePrice: 550.00,
        TrainCategory: "Міжміський",
        RouteType: "Прямий"
    },
    // Частини маршруту з пересадкою: Полтава -> Київ, Київ -> Львів
    {
        TripID: 3,
        TrainID: 3,
        TrainNumber: "120",
        FromStationID: 1,
        ToStationID: 2,
        DepartureDateTime: "2025-11-20T09:00:00",
        ArrivalDateTime:   "2025-11-20T12:00:00",
        BasePrice: 200.00,
        TrainCategory: "Приміський",
        RouteType: "Частина маршруту"
    },
    {
        TripID: 4,
        TrainID: 4,
        TrainNumber: "150",
        FromStationID: 2,
        ToStationID: 3,
        DepartureDateTime: "2025-11-20T13:00:00",
        ArrivalDateTime:   "2025-11-20T18:00:00",
        BasePrice: 300.00,
        TrainCategory: "Міжміський",
        RouteType: "Частина маршруту"
    }
];

// Проміжні зупинки (TripStops)
const tripStops = [
    // Проміжні для рейсу 2 (Полтава → Львів)
    { TripStopID: 1, TripID: 2, StationID: 2, ArrivalTime: "2025-11-21T00:10:00", DepartureTime: "2025-11-21T00:20:00", StopOrder: 1 },
    { TripStopID: 2, TripID: 2, StationID: 4, ArrivalTime: "2025-11-21T04:30:00", DepartureTime: "2025-11-21T04:40:00", StopOrder: 2 }
    // можна додати ще зупинки для інших TripID
];

// TicketTypes (типи квитків)
const ticketTypes = [
    { TicketTypeID: 1, TypeName: "Дорослий",        RequiresSeat: true,  DiscountPercent: 0,  StudentDiscountPercent: 0 },
    { TicketTypeID: 2, TypeName: "Дитячий",         RequiresSeat: true,  DiscountPercent: 50, StudentDiscountPercent: 0 },
    { TicketTypeID: 3, TypeName: "Студентський",    RequiresSeat: true,  DiscountPercent: 0,  StudentDiscountPercent: 30 },
    { TicketTypeID: 4, TypeName: "Немовля без місця", RequiresSeat: false, DiscountPercent: 90, StudentDiscountPercent: 0 }
];

// CarTypes (типи вагонів)
const carTypes = [
    { CarTypeID: 1, CarTypeName: "Плацкарт" },
    { CarTypeID: 2, CarTypeName: "Купе" },
    { CarTypeID: 3, CarTypeName: "СВ" },
    { CarTypeID: 4, CarTypeName: "Сидячий" }
];

// Services (додаткові послуги)
const services = [
    { ServiceID: 1, ServiceName: "Чай",                ServicePrice: 20.00 },
    { ServiceID: 2, ServiceName: "Кава",               ServicePrice: 25.00 },
    { ServiceID: 3, ServiceName: "Постіль",            ServicePrice: 60.00 },
    { ServiceID: 4, ServiceName: "Страхування",        ServicePrice: 40.00 },
    { ServiceID: 5, ServiceName: "Місце для тварини",  ServicePrice: 80.00 },
    { ServiceID: 6, ServiceName: "Великий багаж",      ServicePrice: 50.00 }
];

// Passengers (пасажири)
const passengers = [
    { PassengerID: 1, FullName: "Бережко Міла Романівна" },
    { PassengerID: 2, FullName: "Іванов Петро Сергійович" }
];

// ====================== Робота з елементами форми ======================

const fromStationSelect   = document.getElementById('fromStation');
const toStationSelect     = document.getElementById('toStation');
const tripDateInput       = document.getElementById('tripDate');
const trainCategorySelect = document.getElementById('trainCategory');
const routeTypeSelect     = document.getElementById('routeType');

const resultsSection = document.getElementById('resultsSection');
const resultsBody    = document.getElementById('resultsBody');

const orderSection        = document.getElementById('orderSection');
const selectedRouteInfo   = document.getElementById('selectedRouteInfo');
const passengerSelect     = document.getElementById('passengerSelect');
const ticketTypeSelect    = document.getElementById('ticketTypeSelect');
const carTypeSelect       = document.getElementById('carTypeSelect');
const seatNumberInput     = document.getElementById('seatNumber');
const carNumberInput      = document.getElementById('carNumber');
const withChildCheckbox   = document.getElementById('withChild');
const withAnimalCheckbox  = document.getElementById('withAnimal');
const withBaggageCheckbox = document.getElementById('withBaggage');
const servicesListDiv     = document.getElementById('servicesList');
const ticketPriceSpan     = document.getElementById('ticketPrice');

const ticketSection = document.getElementById('ticketSection');
const ticketView    = document.getElementById('ticketView');

const btnSearch       = document.getElementById('btnSearch');
const btnCalcPrice    = document.getElementById('btnCalcPrice');
const btnConfirmOrder = document.getElementById('btnConfirmOrder');

// Панель для проміжних станцій
const stopsPanel = document.getElementById('stopsPanel');

// Текущий выбранный маршрут (один рейс или комбінований)
let selectedRoute = null;

// ====================== Ініціалізація списків ======================

function fillStations() {
    stations.forEach(s => {
        const opt1 = document.createElement('option');
        opt1.value = s.StationID;
        opt1.textContent = s.StationName;
        fromStationSelect.appendChild(opt1);

        const opt2 = document.createElement('option');
        opt2.value = s.StationID;
        opt2.textContent = s.StationName;
        toStationSelect.appendChild(opt2);
    });
}

function fillPassengers() {
    passengers.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.PassengerID;
        opt.textContent = p.FullName;
        passengerSelect.appendChild(opt);
    });
}

function fillTicketTypes() {
    ticketTypes.forEach(t => {
        const opt = document.createElement('option');
        opt.value = t.TicketTypeID;
        opt.textContent = t.TypeName;
        ticketTypeSelect.appendChild(opt);
    });
}

function fillCarTypes() {
    carTypes.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.CarTypeID;
        opt.textContent = c.CarTypeName;
        carTypeSelect.appendChild(opt);
    });
}

function fillServices() {
    services.forEach(s => {
        const label = document.createElement('label');
        label.classList.add('service-item');

        label.innerHTML = `
            <input type="checkbox" value="${s.ServiceID}" data-price="${s.ServicePrice}">
            ${s.ServiceName} (+${s.ServicePrice} грн)
        `;
        servicesListDiv.appendChild(label);
    });
}

// Виклик при завантаженні сторінки
fillStations();
fillPassengers();
fillTicketTypes();
fillCarTypes();
fillServices();

// ====================== Допоміжні функції ======================

function formatTime(dtString) {
    // "2025-11-20T10:20:00" -> "10:20"
    return dtString.substring(11, 16);
}

function formatDate(dtString) {
    // "2025-11-20T10:20:00" -> "20.11.2025"
    const d = new Date(dtString);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yy = d.getFullYear();
    return `${dd}.${mm}.${yy}`;
}

function getStationName(id) {
    const s = stations.find(x => x.StationID === id);
    return s ? s.StationName : "";
}

// HTML для проміжних зупинок певного рейсу
function getStopsHtmlForTrip(tripId) {
    const stops = tripStops
        .filter(st => st.TripID === tripId)
        .sort((a, b) => a.StopOrder - b.StopOrder);

    if (stops.length === 0) {
        return "<p><em>Проміжні станції відсутні (прямий рейс або не задані в БД).</em></p>";
    }

    let html = `<ul class="stops-list">`;
    stops.forEach(st => {
        const stationName = getStationName(st.StationID);
        const arrTime = st.ArrivalTime ? formatTime(st.ArrivalTime) : "-";
        const depTime = st.DepartureTime ? formatTime(st.DepartureTime) : "-";
        html += `<li>${stationName}: прибуття ${arrTime}, відправлення ${depTime}</li>`;
    });
    html += `</ul>`;
    return html;
}

// ====================== Пошук рейсів ======================

btnSearch.addEventListener('click', () => {
    const fromId = parseInt(fromStationSelect.value);
    const toId   = parseInt(toStationSelect.value);
    const category = trainCategorySelect.value;
    const routeTypeFilter = routeTypeSelect.value;
    const selectedDate = tripDateInput.value; // при бажанні можна додати фільтр по даті

    resultsBody.innerHTML = "";
    selectedRoute = null;
    orderSection.classList.add('hidden');
    ticketSection.classList.add('hidden');
    if (stopsPanel) {
        stopsPanel.classList.add('hidden');
        stopsPanel.innerHTML = "";
    }

    if (!fromId || !toId || fromId === toId) {
        alert("Оберіть різні станції відправлення і прибуття.");
        return;
    }

    // 1) прямі рейси
    const directTrips = trips.filter(t => {
        if (t.RouteType !== "Прямий") return false;
        if (t.FromStationID !== fromId) return false;
        if (t.ToStationID !== toId) return false;
        if (category && t.TrainCategory !== category) return false;
        return true;
    });

    // 2) варіант "з пересадкою" (спрощено)
    const combinedRoutes = [];
    trips.forEach(t1 => {
        trips.forEach(t2 => {
            if (t1.TripID === t2.TripID) return;
            if (t1.ToStationID !== t2.FromStationID) return;      // пересадка в одній станції
            if (t1.FromStationID !== fromId) return;
            if (t2.ToStationID !== toId) return;
            if (category && t1.TrainCategory !== category && t2.TrainCategory !== category) return;

            combinedRoutes.push({
                type: "combined",
                firstTrip: t1,
                secondTrip: t2,
                BasePrice: t1.BasePrice + t2.BasePrice
            });
        });
    });

    // Фільтр по типу маршруту (Прямий / З пересадкою)
    if (routeTypeFilter === "Прямий") {
        combinedRoutes.length = 0;
    } else if (routeTypeFilter === "З пересадкою") {
        directTrips.length = 0;
    }

    // Виводимо результати
    if (directTrips.length === 0 && combinedRoutes.length === 0) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td colspan="7">Маршрутів не знайдено.</td>`;
        resultsBody.appendChild(tr);
    } else {
        // Прямі
        directTrips.forEach(t => {
            const tr = document.createElement('tr');
            const fromName = getStationName(t.FromStationID);
            const toName   = getStationName(t.ToStationID);

            tr.innerHTML = `
                <td>${t.TrainNumber} / ${fromName} → ${toName}</td>
                <td>${formatDate(t.DepartureDateTime)}<br>${formatTime(t.DepartureDateTime)}</td>
                <td>${formatDate(t.ArrivalDateTime)}<br>${formatTime(t.ArrivalDateTime)}</td>
                <td>${t.TrainCategory}</td>
                <td>Прямий</td>
                <td>${t.BasePrice.toFixed(2)} грн</td>
                <td>
                    <button class="btn-small btn-buy" data-type="single" data-tripid="${t.TripID}">Оформити</button>
                    <button class="btn-small btn-stops" data-type="single" data-tripid="${t.TripID}">Станції</button>
                </td>
            `;
            resultsBody.appendChild(tr);
        });

        // Маршрути з пересадкою
        combinedRoutes.forEach((r, index) => {
            const t1 = r.firstTrip;
            const t2 = r.secondTrip;
            const fromName = getStationName(t1.FromStationID);
            const midName  = getStationName(t1.ToStationID);
            const toName   = getStationName(t2.ToStationID);

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${t1.TrainNumber} + ${t2.TrainNumber} / ${fromName} → ${toName} (через ${midName})</td>
                <td>${formatDate(t1.DepartureDateTime)}<br>${formatTime(t1.DepartureDateTime)}</td>
                <td>${formatDate(t2.ArrivalDateTime)}<br>${formatTime(t2.ArrivalDateTime)}</td>
                <td>${t1.TrainCategory} / ${t2.TrainCategory}</td>
                <td>З пересадкою</td>
                <td>${r.BasePrice.toFixed(2)} грн</td>
                <td>
                    <button class="btn-small btn-buy" data-type="combined" data-index="${index}">Оформити</button>
                    <button class="btn-small btn-stops" data-type="combined" data-index="${index}">Станції</button>
                </td>
            `;
            resultsBody.appendChild(tr);
        });
    }

    resultsSection.classList.remove('hidden');

    // Обробка кнопок "Оформити"
    const buyButtons = document.querySelectorAll('.btn-buy');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.getAttribute('data-type');
            if (type === "single") {
                const tripId = parseInt(btn.getAttribute('data-tripid'));
                const t = trips.find(x => x.TripID === tripId);
                openOrderForSingleTrip(t);
            } else {
                const idx = parseInt(btn.getAttribute('data-index'));
                const r = combinedRoutes[idx];
                openOrderForCombinedRoute(r);
            }
        });
    });

    // Обробка кнопок "Станції"
    const stopsButtons = document.querySelectorAll('.btn-stops');
    stopsButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.getAttribute('data-type');
            if (!stopsPanel) return;

            if (type === "single") {
                const tripId = parseInt(btn.getAttribute('data-tripid'));
                const trip = trips.find(x => x.TripID === tripId);
                if (!trip) return;

                const fromName = getStationName(trip.FromStationID);
                const toName   = getStationName(trip.ToStationID);
                const stopsHtml = getStopsHtmlForTrip(trip.TripID);

                stopsPanel.innerHTML = `
                    <h3>Проміжні станції для рейсу ${trip.TrainNumber} (${fromName} → ${toName})</h3>
                    ${stopsHtml}
                `;
                stopsPanel.classList.remove('hidden');

            } else {
                const idx = parseInt(btn.getAttribute('data-index'));
                const route = combinedRoutes[idx];
                if (!route) return;

                const t1 = route.firstTrip;
                const t2 = route.secondTrip;
                const fromName = getStationName(t1.FromStationID);
                const midName  = getStationName(t1.ToStationID);
                const toName   = getStationName(t2.ToStationID);

                const stopsHtml1 = getStopsHtmlForTrip(t1.TripID);
                const stopsHtml2 = getStopsHtmlForTrip(t2.TripID);

                stopsPanel.innerHTML = `
                    <h3>Проміжні станції для маршруту з пересадкою</h3>
                    <p><strong>Маршрут:</strong> ${fromName} → ${toName} (через ${midName})</p>
                    <h4>Поїзд ${t1.TrainNumber} (${fromName} → ${midName})</h4>
                    ${stopsHtml1}
                    <h4>Поїзд ${t2.TrainNumber} (${midName} → ${toName})</h4>
                    ${stopsHtml2}
                `;
                stopsPanel.classList.remove('hidden');
            }
        });
    });
});

// ====================== Відкриття форми оформлення ======================

function openOrderForSingleTrip(trip) {
    selectedRoute = {
        kind: "single",
        trip: trip,
        basePrice: trip.BasePrice
    };

    const fromName = getStationName(trip.FromStationID);
    const toName   = getStationName(trip.ToStationID);

    const stopsHtml = getStopsHtmlForTrip(trip.TripID);

    selectedRouteInfo.innerHTML = `
        <p><strong>Обраний маршрут:</strong> Прямий рейс</p>
        <p>Поїзд: ${trip.TrainNumber}</p>
        <p>Маршрут: ${fromName} → ${toName}</p>
        <p>Відправлення: ${formatDate(trip.DepartureDateTime)} ${formatTime(trip.DepartureDateTime)}</p>
        <p>Прибуття: ${formatDate(trip.ArrivalDateTime)} ${formatTime(trip.ArrivalDateTime)}</p>
        <p>Базова вартість: ${trip.BasePrice.toFixed(2)} грн</p>
        ${stopsHtml}
    `;

    resetOrderForm();
    orderSection.classList.remove('hidden');
    ticketSection.classList.add('hidden');
}

function openOrderForCombinedRoute(route) {
    selectedRoute = {
        kind: "combined",
        firstTrip: route.firstTrip,
        secondTrip: route.secondTrip,
        basePrice: route.BasePrice
    };

    const t1 = route.firstTrip;
    const t2 = route.secondTrip;

    const fromName = getStationName(t1.FromStationID);
    const midName  = getStationName(t1.ToStationID);
    const toName   = getStationName(t2.ToStationID);

    const stopsHtml1 = getStopsHtmlForTrip(t1.TripID);
    const stopsHtml2 = getStopsHtmlForTrip(t2.TripID);

    selectedRouteInfo.innerHTML = `
        <p><strong>Обраний маршрут:</strong> З пересадкою</p>
        <p>Поїзд 1: ${t1.TrainNumber} (${fromName} → ${midName})</p>
        <p>Поїзд 2: ${t2.TrainNumber} (${midName} → ${toName})</p>
        <p>Відправлення: ${formatDate(t1.DepartureDateTime)} ${formatTime(t1.DepartureDateTime)}</p>
        <p>Прибуття: ${formatDate(t2.ArrivalDateTime)} ${formatTime(t2.ArrivalDateTime)}</p>
        <p>Сумарна базова вартість: ${route.BasePrice.toFixed(2)} грн</p>
        <div class="stops-block">
            <h4>Проміжні станції (поїзд 1):</h4>
            ${stopsHtml1}
            <h4>Проміжні станції (поїзд 2):</h4>
            ${stopsHtml2}
        </div>
    `;

    resetOrderForm();
    orderSection.classList.remove('hidden');
    ticketSection.classList.add('hidden');
}

function resetOrderForm() {
    seatNumberInput.value = "";
    carNumberInput.value  = "";
    withChildCheckbox.checked   = false;
    withAnimalCheckbox.checked  = false;
    withBaggageCheckbox.checked = false;
    ticketPriceSpan.textContent = "0.00 грн";

    const serviceCheckboxes = servicesListDiv.querySelectorAll('input[type="checkbox"]');
    serviceCheckboxes.forEach(ch => ch.checked = false);
}

// ====================== Розрахунок ціни ======================

function calculateTicketPrice() {
    if (!selectedRoute) {
        alert("Спочатку оберіть маршрут.");
        return;
    }

    const ticketTypeId = parseInt(ticketTypeSelect.value);
    const ticketType = ticketTypes.find(t => t.TicketTypeID === ticketTypeId);

    if (!ticketType) {
        alert("Оберіть тип квитка.");
        return;
    }

    let base = selectedRoute.basePrice;

    // Аналог dbo.CalculateTicketPrice
    let price = base
        * (1 - ticketType.DiscountPercent / 100.0)
        * (1 - ticketType.StudentDiscountPercent / 100.0);

    // Додаємо послуги
    const serviceCheckboxes = servicesListDiv.querySelectorAll('input[type="checkbox"]');
    serviceCheckboxes.forEach(ch => {
        if (ch.checked) {
            const servicePrice = parseFloat(ch.getAttribute('data-price'));
            price += servicePrice;
        }
    });

    if (withAnimalCheckbox.checked) {
        const s = services.find(x => x.ServiceName === "Місце для тварини");
        if (s) price += s.ServicePrice;
    }
    if (withBaggageCheckbox.checked) {
        const s = services.find(x => x.ServiceName === "Великий багаж");
        if (s) price += s.ServicePrice;
    }

    ticketPriceSpan.textContent = `${price.toFixed(2)} грн`;
    return price;
}

btnCalcPrice.addEventListener('click', () => {
    calculateTicketPrice();
});

// ====================== Підтвердження замовлення ======================

btnConfirmOrder.addEventListener('click', () => {
    if (!selectedRoute) {
        alert("Маршрут не обрано.");
        return;
    }

    const passengerId = parseInt(passengerSelect.value);
    const passenger   = passengers.find(p => p.PassengerID === passengerId);
    if (!passenger) {
        alert("Оберіть пасажира.");
        return;
    }

    const ticketTypeId = parseInt(ticketTypeSelect.value);
    const ticketType = ticketTypes.find(t => t.TicketTypeID === ticketTypeId);
    if (!ticketType) {
        alert("Оберіть тип квитка.");
        return;
    }

    const carTypeId = parseInt(carTypeSelect.value);
    const carType = carTypes.find(c => c.CarTypeID === carTypeId);
    if (!carType) {
        alert("Оберіть тип вагона.");
        return;
    }

    const seat = seatNumberInput.value.trim();
    const car  = carNumberInput.value.trim();

    const finalPrice = calculateTicketPrice();

    const chosenServices = [];
    const serviceCheckboxes = servicesListDiv.querySelectorAll('input[type="checkbox"]');
    serviceCheckboxes.forEach(ch => {
        if (ch.checked) {
            const serviceId = parseInt(ch.value);
            const srv = services.find(s => s.ServiceID === serviceId);
            if (srv) chosenServices.push(srv.ServiceName);
        }
    });
    if (withAnimalCheckbox.checked) {
        chosenServices.push("Місце для тварини");
    }
    if (withBaggageCheckbox.checked) {
        chosenServices.push("Великий багаж");
    }

    renderTicket(passenger, ticketType, carType, seat, car, chosenServices, finalPrice);

    ticketSection.classList.remove('hidden');
    alert("Замовлення оформлено (демо-режим).");
});

// ====================== Відображення квитка ======================

function renderTicket(passenger, ticketType, carType, seat, car, chosenServices, finalPrice) {
    let routeInfoHtml = "";

    if (selectedRoute.kind === "single") {
        const t = selectedRoute.trip;
        routeInfoHtml = `
            <p><strong>Маршрут:</strong> ${getStationName(t.FromStationID)} → ${getStationName(t.ToStationID)}</p>
            <p><strong>Поїзд:</strong> ${t.TrainNumber} (${t.TrainCategory})</p>
            <p><strong>Відправлення:</strong> ${formatDate(t.DepartureDateTime)} ${formatTime(t.DepartureDateTime)}</p>
            <p><strong>Прибуття:</strong> ${formatDate(t.ArrivalDateTime)} ${formatTime(t.ArrivalDateTime)}</p>
        `;
    } else {
        const t1 = selectedRoute.firstTrip;
        const t2 = selectedRoute.secondTrip;
        const fromName = getStationName(t1.FromStationID);
        const midName  = getStationName(t1.ToStationID);
        const toName   = getStationName(t2.ToStationID);

        routeInfoHtml = `
            <p><strong>Маршрут:</strong> ${fromName} → ${toName} (через ${midName})</p>
            <p><strong>Поїзд 1:</strong> ${t1.TrainNumber} (${t1.TrainCategory})</p>
            <p><strong>Поїзд 2:</strong> ${t2.TrainNumber} (${t2.TrainCategory})</p>
            <p><strong>Відправлення:</strong> ${formatDate(t1.DepartureDateTime)} ${formatTime(t1.DepartureDateTime)}</p>
            <p><strong>Прибуття:</strong> ${formatDate(t2.ArrivalDateTime)} ${formatTime(t2.ArrivalDateTime)}</p>
        `;
    }

    const servicesHtml = chosenServices.length > 0
        ? chosenServices.join(", ")
        : "Без додаткових послуг";

    ticketView.innerHTML = `
        <div class="ticket">
            <h3>Електронний квиток (демо)</h3>
            <p><strong>Пасажир:</strong> ${passenger.FullName}</p>
            ${routeInfoHtml}
            <p><strong>Тип квитка:</strong> ${ticketType.TypeName}</p>
            <p><strong>Тип вагона:</strong> ${carType.CarTypeName}</p>
            <p><strong>Вагон / місце:</strong> ${car || "-"} / ${seat || "-"}</p>
            <p><strong>Послуги:</strong> ${servicesHtml}</p>
            <p><strong>Підсумкова вартість:</strong> ${finalPrice.toFixed(2)} грн</p>
            <p class="ticket-note">Квиток згенеровано в навчальному режимі. Для друку можна використати функцію браузера «Друк».</p>
        </div>
    `;
}
