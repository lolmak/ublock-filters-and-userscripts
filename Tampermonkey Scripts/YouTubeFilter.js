// ==UserScript==
// @name         [GS] YouTube рекомендации в ваших руках
// @namespace    Geometry Space
// @author       lolmak (https://boosty.to/lolmak)
// @version      1.0.1
// @description  Настройте рекомендации под ваши нужды
// @match        *://*.youtube.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @homepageURL  https://boosty.to/lolmak
// @supportURL   https://discord.gg/kmza9YD
// @updateURL    https://raw.githubusercontent.com/lolmak/ublock-filters-and-userscripts/refs/heads/main/Tampermonkey%20Scripts/YouTubeFilter.js
// @downloadURL  https://raw.githubusercontent.com/lolmak/ublock-filters-and-userscripts/refs/heads/main/Tampermonkey%20Scripts/YouTubeFilter.js
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const style = document.createElement("style");
    style.textContent = `
.GSFilterPanel {
	color: white;
    display: flex;
    max-height: 32px;
    position: relative;
    z-index: 9999;
}

.GSFilterLogo {
    max-width: 32px;
    max-height: 32px;
    padding-left: 24px;
}

.boostyLogo {
    max-width: 32px;
    max-height: 32px;
    padding-left: 12px;
}

.jhemButton, .musicButton, .watchedButton {
    margin-left: 12px;
	padding: 0px 12px;
	color: #f1f1f1;
	background-color: #272727;
    border-radius: 8px;
    border: 0px solid;
    font-weight: bold;
    height: 32px;
    white-space: nowrap;
    cursor: pointer;
}

.jhemButton.active, .musicButton.active, .watchedButton.active {
	color: #272727;
    background-color: #f1f1f1;
}

.lessThenFilter {
	margin-left: 12px;
	padding: 0px 12px;
	color: #f1f1f1;
	background-color: #272727;
    border-radius: 8px;
    border: 0px solid;
    height: 32px;
    display: flex;
    align-items: center;
}

.lessThenFilterFp, .lessThenFilterSp {
	white-space: nowrap;
    height: 32px;
    font-weight: bold;
    font-size: 14px;
    align-items: center;
    display: flex;
    user-select: none;
}

.lessThenFilterInput {
	margin: 0px 3px;
	max-height: 20px;
	width: 36px;
    border-radius: 8px;
    border: 0px solid #ccc;
    padding-left: 6px;
}

.lessThenFilterInput:focus {
	border-color: #f1f1f1;
    outline: none;
}

.lessThenFilter.active {
	color: #272727;
	background-color: #f1f1f1;
}

.hiddenVideo {
	display: none !important;
}
`;
    document.head.appendChild(style);

    let startUrl = location.href;
    const filterConfig = [false, 0, false, false];
    async function generatePanel() {
        if (location.href == 'https://www.youtube.com/') {
            console.log('GS скрипт инициализирован, начинается выполнение...');
            const GSFilterCheck = document.querySelector(".GSFilterPanel");
            if (!GSFilterCheck) {
                let filterBar = document.querySelector("#header .ytd-rich-grid-renderer");
                let elPosition = 'afterend';
                if (!filterBar) {
                    filterBar = document.querySelectorAll(".ytd-two-column-browse-results-renderer")[1];
                    elPosition = 'beforebegin';
                }
                const GSFilterPanel = document.createElement('div');
                GSFilterPanel.className = "GSFilterPanel";
                filterBar.insertAdjacentElement(elPosition, GSFilterPanel);

                const GSlink = document.createElement("a");
                GSlink.href = "https://discord.gg/UZUPNv8f58";
                GSlink.target = "_blank";

                const filterIcon = document.createElement('img');
                filterIcon.src = "https://raw.githubusercontent.com/lolmak/lolmak.github.io/refs/heads/main/sosalTest/IMG/gscircle.png";
                filterIcon.alt = "GS logo";
                filterIcon.title = "Discord сервер разработчика";
                filterIcon.className = "GSFilterLogo";
                GSlink.appendChild(filterIcon);
                GSFilterPanel.appendChild(GSlink);
                if (elPosition == 'beforebegin') {
                    filterIcon.style.marginLeft = '10px';
                }

                const boostyLink = document.createElement("a");
                boostyLink.href = "https://boosty.to/lolmak";
                boostyLink.target = "_blank";

                const boostyIcon = document.createElement('img');
                boostyIcon.src = "https://raw.githubusercontent.com/lolmak/lolmak.github.io/refs/heads/main/sosalTest/IMG/boosty.png";
                boostyIcon.alt = "Boosty logo";
                boostyIcon.title = "Поддержать разработчика на Boosty";
                boostyIcon.className = "boostyLogo";
                boostyLink.appendChild(boostyIcon);
                GSFilterPanel.appendChild(boostyLink);

                const jhemButton = document.createElement('button');
                jhemButton.className = "jhemButton";
                jhemButton.textContent = "Скрыть джемы";
                GSFilterPanel.appendChild(jhemButton);

                const musicButton = document.createElement('button');
                musicButton.className = "musicButton";
                musicButton.textContent = "Скрыть исполнителей";
                GSFilterPanel.appendChild(musicButton);

                const watchedButton = document.createElement('button');
                watchedButton.className = "watchedButton";
                watchedButton.textContent = "Скрыть просмотренное";
                GSFilterPanel.appendChild(watchedButton);

                const lessThenFilter = document.createElement('div');
                lessThenFilter.className = "lessThenFilter";

                const lessThenFilterFp = document.createElement('a');
                lessThenFilterFp.className = "lessThenFilterFp";
                lessThenFilterFp.textContent = "Скрыть видео <";
                lessThenFilter.appendChild(lessThenFilterFp);

                const lessThenFilterInput = document.createElement('input');
                lessThenFilterInput.type = "number";
                lessThenFilterInput.placeholder = "0";
                lessThenFilterInput.className = "lessThenFilterInput";
                lessThenFilter.appendChild(lessThenFilterInput);

                const lessThenFilterSp = document.createElement('a');
                lessThenFilterSp.className = "lessThenFilterSp";
                lessThenFilterSp.textContent = "мин.";
                lessThenFilter.appendChild(lessThenFilterSp);

                GSFilterPanel.appendChild(lessThenFilter);
            }
        }
    }

    // Запускаем при загрузке страницы и наблюдаем за изменениями
    setInterval(() => {
        if (startUrl != 'https://www.youtube.com/' && location.href == 'https://www.youtube.com/') {
            startUrl = 'https://www.youtube.com/';
            window.location.reload(true);
            return;
        }
        const allButton = document.querySelector(".ytChipShapeButtonReset");
        const GSFilterCheck = document.querySelector(".GSFilterPanel");
        if (allButton && !GSFilterCheck) {
            generatePanel();
        } else {
            const recContent = document.querySelectorAll(".ytd-two-column-browse-results-renderer")[1];
            if (recContent && !GSFilterCheck) {
                generatePanel();
            }
        }
    }, 500);

    // Кнопки
    document.addEventListener('click', async (event) => {
        if (event.target.closest('.jhemButton')) {
            if (event.target.classList.contains("active")) {
                filterConfig[0] = false;
                await event.target.classList.remove('active');
                runGSFilter();
            } else {
                filterConfig[0] = true;
                await event.target.classList.add('active');
                runGSFilter();
            }
        }

        if (event.target.closest('.musicButton')) {
            if (event.target.classList.contains("active")) {
                filterConfig[2] = false;
                await event.target.classList.remove('active');
                runGSFilter();
            } else {
                filterConfig[2] = true;
                await event.target.classList.add('active');
                runGSFilter();
            }
        }

        if (event.target.closest('.watchedButton')) {
            if (event.target.classList.contains("active")) {
                filterConfig[3] = false;
                await event.target.classList.remove('active');
                runGSFilter();
            } else {
                filterConfig[3] = true;
                await event.target.classList.add('active');
                runGSFilter();
            }
        }
    });

    // Фильтр для фильтра по длительности
    async function filterForFilterLessThen() {
        const lessThenFilterInputFilter = document.querySelector(".lessThenFilterInput");
        const lessThenFilterFilter = document.querySelector(".lessThenFilter");

        if (!lessThenFilterInputFilter || !lessThenFilterFilter) {
            return;
        }

        lessThenFilterInputFilter.addEventListener("input", () => {
            lessThenFilterInputFilter.value = lessThenFilterInputFilter.value.replace(/[^0-9]/g, '');

            if (parseInt(lessThenFilterInputFilter.value, 10) > 99) {
                lessThenFilterInputFilter.value = "99";
            } else if (parseInt(lessThenFilterInputFilter.value, 10) < 0) {
                lessThenFilterInputFilter.value = "0";
            }

            if (parseInt(lessThenFilterInputFilter.value, 10) != 0) {
                lessThenFilterFilter.classList.add('active');
            } else if (parseInt(lessThenFilterInputFilter.value, 10) == 0) {
                lessThenFilterFilter.classList.remove('active');
            }

            filterConfig[1] = parseInt(lessThenFilterInputFilter.value, 10);
            if (isNaN(parseInt(lessThenFilterInputFilter.value, 10))) {
                lessThenFilterFilter.classList.remove('active');
                filterConfig[1] = 0;
            }
            runGSFilter();
        });
    }


    // Работа фильтра (сердце)
    async function runGSFilter() {
        const recContent = document.querySelector("#contents");
        if (!recContent) {
            return;
        }
        const videos = recContent.querySelectorAll("ytd-rich-item-renderer");
        videos.forEach(video => {
            video.removeAttribute("is-in-first-column");
            video.style.marginLeft = '10px';

            // Проверяем является ли видео Джемом?
            const badgeStatus = video.querySelector(".yt-badge-shape__text");
            if (!badgeStatus) {
                return;
            }
            if (badgeStatus.textContent == 'Джем') {
                if (filterConfig[0] == true) {
                    video.classList.add("hiddenVideo");
                    return;
                } else if (filterConfig[0] == false) {
                    video.classList.remove("hiddenVideo");
                }
            }

            // Проверяем длится ли видео < n минут?
            const partsTime = badgeStatus.textContent.split(":");
            if (partsTime) {
                const minutes = partsTime.length === 2 ? partsTime[0] : partsTime[partsTime.length - 2];
                if (filterConfig[1] > Number(minutes)) {
                    video.classList.add("hiddenVideo");
                    return;
                } else if (filterConfig[1] <= Number(minutes)) {
                    video.classList.remove("hiddenVideo");
                }
            }

            // Проверяем является ли автор видео музыкальным исполнителем?
            const pathElemPartial = video.querySelector('path[d*="M19.222"]');
            if (pathElemPartial) {
                if (filterConfig[2]) {
                    video.classList.add("hiddenVideo");
                    return;
                } else {
                    video.classList.remove("hiddenVideo");
                }
            }

            const videoAuthorName = video.querySelector('.yt-core-attributed-string__link--call-to-action-color')?.textContent;
            if (videoAuthorName) {
                if (videoAuthorName.includes('- Topic')) {
                    if (filterConfig[2]) {
                        video.classList.add("hiddenVideo");
                        return;
                    } else {
                        video.classList.remove("hiddenVideo");
                    }
                }
            }

            // Проверяем является ли видео открытым ранее
            const isWatchet = video.querySelector('.ytThumbnailOverlayProgressBarHostWatchedProgressBarSegment');
            if (isWatchet) {
                if (filterConfig[3]) {
                    video.classList.add("hiddenVideo");
                    return;
                } else {
                    video.classList.remove("hiddenVideo");
                }
            }

            // Пересобрать сетку
            recContent.offsetHeight; // форсируем reflow
        });
    }

    function runObserver(mutations, observer) {
        runGSFilter(mutations, observer);
        filterForFilterLessThen(mutations, observer);
    }

    const observer = new MutationObserver(runObserver);
    observer.observe(document.body, { childList: true, subtree: true });
})();
