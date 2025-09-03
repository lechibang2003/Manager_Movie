document.addEventListener('DOMContentLoaded', function handleIndexPage() {
    // slide trang chủ
    let nextDom = document.getElementById('next');
    let prevDom = document.getElementById('prev');
    let carouselDom = document.querySelector('.carousel');
    let listItemDom = document.querySelector('.carousel .list');
    let thumbnailDom = document.querySelector('.carousel .thumbnail');

    nextDom.onclick = function() {
        showSlider('next');
    }

    prevDom.onclick = function() {
        showSlider('prev');
    }
    let timeRunning = 2000;
    let timeAutoNext = 60000;
    let runTimeOut;
    let runAutoRun = setTimeout(() => {
        nextDom.click();
    }, timeAutoNext);

    function showSlider(type) {
        let itemSlider = document.querySelectorAll('.carousel .list .item');
        let itemThumbnail = document.querySelectorAll('.carousel .thumbnail .item-thumbnail');

        if (type === 'next') {
            listItemDom.appendChild(itemSlider[0]);
            thumbnailDom.appendChild(itemThumbnail[0]);
            carouselDom.classList.add('next');
        } else {
            let positionLastItem = itemSlider.length - 1;
            listItemDom.prepend(itemSlider[positionLastItem]);
            thumbnailDom.prepend(itemThumbnail[positionLastItem]);
            carouselDom.classList.add('prev');
        }

        clearTimeout(runTimeOut);
        runTimeOut = setTimeout(() => {
            carouselDom.classList.remove('next');
            carouselDom.classList.remove('prev');
        }, timeRunning);

        clearTimeout(runAutoRun);
        runAutoRun = setTimeout(() => {
            nextDom.click();
        }, timeAutoNext);
    }
    // end slide trang chủ

    // slider list movie sử dụng js swiper
    var swiper = new Swiper(".slider-list-movie", {
        slidesPerView: 4,
        spaceBetween: 20,
        slidesPerGroup: 1,
        loop: true,
        loopFillGroupWithBlank: true,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".swiper-btn-next",
            prevEl: ".swiper-btn-prev",
        },
    });
    //end slide list movie sử dụng js swiper


    // xử lý hiển thị cho nút xem thêm ở menu đề xuất
    const itemsToShowInitially = 4;
    const itemsPerLoad = 4;
    const btnXemThem = document.querySelector('.btn-xemthem-dexuat button');
    const menuDexuatChild = document.querySelector('.menu-dexuat-child');
    const cards = document.querySelectorAll('.menu-dexuat-child .swiper-slide');
    const spinner = document.querySelector('.spinner');
    const hrqc = document.querySelector('.hr-x-qc');


    let currentIndex = itemsToShowInitially;
    hrqc.style.display = 'none';

    function showItems(startIndex, endIndex) {
        for (let i = startIndex; i < endIndex; i++) {
            cards[i].style.display = 'block';
        }
    }

    function loadMoreItems() {
        const endIndex = Math.min(currentIndex + itemsPerLoad, cards.length);
        showItems(currentIndex, endIndex);
        currentIndex = endIndex;
        if (currentIndex >= cards.length) {
            btnXemThem.style.display = 'none';
        }
        spinner.style.display = 'none';

        // Kiểm tra xem còn phần tử nào không để hiển thị lại nút "Xem thêm"
        if (currentIndex < cards.length) {
            btnXemThem.style.display = 'block';
            hrqc.style.display = 'none';

        }
    }

    btnXemThem.addEventListener('click', function() {
        btnXemThem.style.display = 'none'; // Ẩn nút "Xem thêm"
        spinner.style.display = 'block'; // Hiển thị spinner
        setTimeout(function() {
            hrqc.style.display = 'block';
            loadMoreItems();
        }, 1000);
    });

    // Ẩn các phần tử ban đầu ngoại trừ số lượng muốn hiển thị ban đầu
    for (let i = itemsToShowInitially; i < cards.length; i++) {
        cards[i].style.display = 'none';
    }

    // Kiểm tra xem cần hiển thị nút "Xem thêm" hay không
    if (cards.length <= itemsToShowInitially) {
        btnXemThem.style.display = 'none';
    }

    // end xử lý hiển thị cho nút xem thêm ở menu đề xuất

    // xử lý hiển thị cho nút xem thêm ở menu thịnh hành
    const itemsToShowInitiallyth = 4;
    const itemsPerLoadth = 4;
    const btnXemThemth = document.querySelector('.btn-xemthem-thinhhanh button');
    const menuThinhHanhtChildth = document.querySelector('.menu-thinhhanh-child');
    const cardsth = document.querySelectorAll('.menu-thinhhanh-child .swiper-slide');
    const spinnerth = document.querySelector('.spinnerr');


    let currentIndexth = itemsToShowInitiallyth;

    function showItemsth(startIndexth, endIndexth) {
        for (let i = startIndexth; i < endIndexth; i++) {
            cardsth[i].style.display = 'block';
        }
    }

    function loadMoreItemsth() {
        const endIndexth = Math.min(currentIndexth + itemsPerLoadth, cardsth.length);
        showItemsth(currentIndexth, endIndexth);
        currentIndexth = endIndexth;
        if (currentIndexth >= cardsth.length) {
            btnXemThemth.style.display = 'none';
        }
        spinnerth.style.display = 'none';

        // Kiểm tra xem còn phần tử nào không để hiển thị lại nút "Xem thêm"
        if (currentIndexth < cardsth.length) {
            btnXemThemth.style.display = 'block';

        }
    }

    btnXemThemth.addEventListener('click', function() {
        btnXemThemth.style.display = 'none'; // Ẩn nút "Xem thêm"
        spinnerth.style.display = 'block'; // Hiển thị spinner
        setTimeout(function() {
            loadMoreItemsth();
        }, 1000);
    });

    // Ẩn các phần tử ban đầu ngoại trừ số lượng muốn hiển thị ban đầu
    for (let i = itemsToShowInitiallyth; i < cardsth.length; i++) {
        cardsth[i].style.display = 'none';
    }

    // Kiểm tra xem cần hiển thị nút "Xem thêm" hay không
    if (cardsth.length <= itemsToShowInitiallyth) {
        btnXemThemth.style.display = 'none';
    }

    // end xử lý hiển thị cho nút xem thêm ở menu thịnh hành

    ///

    // xử lý các chức năng trong video
    var video = document.getElementById("myVideo-banner-qc");
    var playPauseBtn = document.getElementById("playPauseBtn");
    var muteUnmuteBtn = document.getElementById("muteUnmuteBtn");
    var scrubberTimeout; // Biến để lưu trữ timeout
    var mousemoveTimeout; // Biến để lưu trữ timeout cho sự kiện mousemove
    var controlsVisible = false; // Biến để theo dõi trạng thái của các chức năng điều khiển
    var mouseOverControls = false; // Biến để theo dõi trạng thái của con trỏ trên các nút điều khiển

    playPauseBtn.addEventListener("click", function() {
        togglePlayPause();
    });

    muteUnmuteBtn.addEventListener("click", function() {
        toggleMuteUnmute();
    });

    // Sự kiện xảy ra khi con trỏ chuột vào nút play/pause
    playPauseBtn.addEventListener("mouseover", function() {
        mouseOverControls = true;
    });

    // Sự kiện xảy ra khi con trỏ chuột rời khỏi nút play/pause
    playPauseBtn.addEventListener("mouseleave", function() {
        mouseOverControls = false;
    });

    // Sự kiện xảy ra khi con trỏ chuột vào nút mute/unmute
    muteUnmuteBtn.addEventListener("mouseover", function() {
        mouseOverControls = true;
    });

    // Sự kiện xảy ra khi con trỏ chuột rời khỏi nút mute/unmute
    muteUnmuteBtn.addEventListener("mouseleave", function() {
        mouseOverControls = false;
    });

    // Sự kiện xảy ra khi con trỏ chuột vào video
    video.addEventListener("mouseover", function() {
        if (!controlsVisible && !mouseOverControls) {
            showControls();
        }
    });

    // Sự kiện xảy ra khi con trỏ chuột di chuyển trên video
    video.addEventListener("mousemove", function() {
        if (!controlsVisible && !mouseOverControls) {
            showControls();
        }
        clearTimeout(mousemoveTimeout);
        mousemoveTimeout = setTimeout(function() {
            if (!mouseOverControls) {
                hideControls();
            }
        }, 2000);
    });

    // Sự kiện xảy ra khi con trỏ chuột rời khỏi video
    video.addEventListener("mouseout", function(event) {
        if (!mouseOverControls && !event.relatedTarget.classList.contains('control-btn')) {
            hideControls();
        }
    });

    // chuyển đổi từ play thành pause || ngược lại
    function togglePlayPause() {
        if (video.paused) {
            video.play();
            playPauseBtn.innerHTML = '<i class="bi bi-pause"></i>';
        } else {
            video.pause();
            playPauseBtn.innerHTML = '<i class="bi bi-play-fill"></i>';
        }
    }

    //chuyển đổi từ muted sang unmuted || ngược lại
    function toggleMuteUnmute() {
        if (video.muted) {
            video.muted = false;
            muteUnmuteBtn.innerHTML = '<i class="bi bi-volume-up-fill"></i>';
        } else {
            video.muted = true;
            muteUnmuteBtn.innerHTML = '<i class="bi bi-volume-mute-fill"></i>';
        }
    }

    // Keyboard controls
    document.addEventListener("keydown", function(event) {
        switch (event.key) {
            case " ": // Đặt lệnh khi bấm vào phím Space play/pause
                event.preventDefault();
                togglePlayPause();
                break;
            case "m": // Đặt lệnh khi bấm vào chữ M thì mute/unmute
                event.preventDefault();
                toggleMuteUnmute();
                break;
        }
    });

    // Hiển thị các chức năng khi người dùng rê chuột vào video
    function showControls() {
        clearTimeout(scrubberTimeout); // Xóa timeout hiện tại
        playPauseBtn.style.opacity = 1;
        muteUnmuteBtn.style.opacity = 1;
        controlsVisible = true;
    }

    // ẩn các chức năng đi sau 2s khi người dùng không hoạt động
    function hideControls() {
        if (!video.paused) {
            scrubberTimeout = setTimeout(function() {
                playPauseBtn.style.opacity = 0;
                muteUnmuteBtn.style.opacity = 0;
                controlsVisible = false;
            }, 2000);
        }
    }

    // tự động thay đổi play/pause(icon) khi video đến cuối
    video.addEventListener("ended", function() {
        playPauseBtn.innerHTML = '<i class="bi bi-arrow-clockwise"></i>';
    });
    // end xử lý các chức năng trong video
});

/////////

document.addEventListener('DOMContentLoaded', function handleMoviePage() {

    // hiển thị vòng tỉ lệ điểm đánh giá trong trang movie
    const ratingElements = document.querySelectorAll('.rating-movie-child');

    ratingElements.forEach(function(element) {
        const rating = parseFloat(element.getAttribute('data-rating'));
        element.style.setProperty('--rating', rating / 10);
        element.querySelector('.point-data-rating').textContent = rating.toFixed(1); // đảm bảo hiển thị ra số thập phân, ví dụ 4.0 5.0
    });
    // end hiển thị vòng tỉ lệ điểm đánh giá trong trang movie

    // xử lý chức năng của video trong trang movie

    var videoBigMovie = document.getElementById("video-big-movie");
    var muteUnmuteBtnMovie = document.getElementById("muteUnmuteBtnMovie");

    muteUnmuteBtnMovie.addEventListener("click", function() {
        toggleMuteUnmuteMovie()
    });


    //chuyển đổi từ muted sang unmuted và ngược lại
    function toggleMuteUnmuteMovie() {
        if (videoBigMovie.muted) {
            videoBigMovie.muted = false;
            muteUnmuteBtnMovie.innerHTML = '<i class="bi bi-volume-up-fill"></i>';
        } else {
            videoBigMovie.muted = true;
            muteUnmuteBtnMovie.innerHTML = '<i class="bi bi-volume-mute-fill"></i>';
        }
    }


    // end sử lý các chức năng trong trang movie

    /////////

    // slide cho trang movie
    var myCustomSwiper = new Swiper('.custom-swiper-container', {
        slidesPerView: 5,
        spaceBetween: -70,
        loop: false,
        navigation: {
            nextEl: '.custom-swiper-button-next',
            prevEl: '.custom-swiper-button-prev',
        },
    });
    // end slide cho trang movie

    //slider tabpanel chọn thập trang movie
    let currentIndex = 0;
    const slides = document.querySelectorAll('.item-modal-body-movie-btn');
    const totalSlides = slides.length;
    const itemPerSlide = 7;
    const itemsToScroll = 5;

    const prevButtonMovie = document.getElementById('prevBtnMovie')
    const nextButtonMovie = document.getElementById('nextBtnMovie')

    function updateButtons() {
        // ẩn nút prev nếu đang ở đầu
        if (currentIndex === 0) {
            prevButtonMovie.style.display = 'none';
        } else {
            prevButtonMovie.style.display = 'block';
        }

        // ẩn nút next nếu đang ở cuối
        if (currentIndex >= totalSlides - itemPerSlide) {
            nextButtonMovie.style.display = 'none';
        } else {
            nextButtonMovie.style.display = 'block';
        }

        // ẩn 2 nút nếu kích thước slides nhỏ hơn hoặc bằng với kích thước khung chứa
        if (totalSlides <= itemPerSlide) {
            prevButtonMovie.style.display = 'none';
            nextButtonMovie.style.display = 'none';
        }
    }

    nextButtonMovie.addEventListener('click', () => {
        if (currentIndex < totalSlides - itemPerSlide) {
            currentIndex += itemsToScroll;
            if (currentIndex > totalSlides - itemPerSlide) {
                currentIndex = totalSlides - itemPerSlide;
            }
        }
        updateSlider();
        updateButtons();
    });

    prevButtonMovie.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex -= itemsToScroll;
            if (currentIndex < 0) {
                currentIndex = 0;
            }
        }
        updateSlider();
        updateButtons();
    });

    // hàm cập nhật slider
    function updateSlider() {
        const sliderMovie = document.getElementById('modal-movie-tabpanel');
        const slideWidth = document.querySelector('.item-modal-body-movie-btn').clientWidth;
        sliderMovie.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    }

    updateButtons();

    //end slider tabpanel chọn thập trang movie
});

// trang movie detail
document.addEventListener('DOMContentLoaded', function handleMoviePageDetail() {
    let HienThiSoTap = document.getElementById('btn-hienthithem-sotap');
    let content = document.querySelector('.movie-sotap-tab-con');
    let button = document.querySelector('.toggle-button');

    // Kiểm tra chiều cao khi DOM đã sẵn sàng
    setTimeout(checkContentHeight, 50);

    function toggleHienThiSoTap() {
        // Toggle mở rộng / thu gọn nội dung
        content.classList.toggle('expanded');

        // Cập nhật trạng thái icon (mũi tên) sau khi toggle
        if (content.classList.contains('expanded')) {
            button.innerHTML = '<i class="bi bi-chevron-down"></i>'; // Mũi tên lên khi mở rộng
        } else {
            button.innerHTML = '<i class="bi bi-chevron-up"></i>'; // Mũi tên xuống khi thu gọn
        }

        // Sau khi toggle, luôn kiểm tra lại chiều cao nhưng icon không được ẩn nếu nội dung vẫn dài hơn khung
        setTimeout(checkContentHeight, 500); // Trì hoãn để chắc chắn mọi thứ đã render đúng
    }

    HienThiSoTap.onclick = function() {
        toggleHienThiSoTap();
    }

    function checkContentHeight() {
        const container = content.parentElement; // Lấy phần tử chứa khung (container)
        const contentHeight = content.scrollHeight; // Chiều cao thực của nội dung
        const containerHeight = container.clientHeight; // Chiều cao của khung chứa

        // Luôn kiểm tra nếu nội dung vượt quá khung chứa, icon sẽ luôn được giữ
        if (contentHeight > containerHeight) {
            button.style.display = 'inline'; // Hiển thị icon
        } else if (!content.classList.contains('expanded')) {
            // Chỉ ẩn icon khi nội dung nhỏ hơn hoặc bằng khung chứa và trạng thái không được mở rộng
            button.style.display = 'none';
        }
    }
});

// end trang movie detail