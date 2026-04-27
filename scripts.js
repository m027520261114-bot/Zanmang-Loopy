// 1. 온라인 사용자 목록 (배열 요소 문자열 처리)
const onlineUsers = ['뽀로로', '크롱', '에디', '포비', '패티'];

document.addEventListener('DOMContentLoaded', () => {
  // 온라인 유저 목록 출력
  const onlineUsersList = document.getElementById('online-users');
  if (onlineUsersList) {
    onlineUsers.forEach(user => {
      const listItem = document.createElement('li');
      listItem.textContent = user;
      onlineUsersList.appendChild(listItem);
    });
  }

  // 2. 사이드바 토글 기능
  const toggleBtn = document.getElementById('toggle-sidebar');
  const sidebar = document.getElementById('sidebar');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.style.display = (sidebar.style.display === 'none') ? 'block' : 'none';
    });
  }
});

// 3. 이미지 슬라이드 (3초 간격)
document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slideshow img');
  if (slides.length > 0) {
    let currentSlideIndex = 0;
    function showNextSlide() {
      slides.forEach(slide => {
        slide.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
        slide.classList.remove('active');
      });
      slides[currentSlideIndex].classList.add('active');
      currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    }
    setInterval(showNextSlide, 3000);
  }
});

// 4. 게시글 작성 및 "삭제" 기능
document.addEventListener('DOMContentLoaded', () => {
  const submitBtn = document.getElementById('submit-btn');
  const postContainer = document.getElementById('post-container');

  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const postTitle = document.getElementById('post-title').value;
      const postContent = document.getElementById('post-content').value;

      if (postTitle.trim() === '' || postContent.trim() === '') {
        alert('제목과 내용을 모두 입력해주세요.');
        return;
      }

      // 게시글 요소 생성 (삭제 버튼 포함)
      const postElement = createPostElement(postTitle, postContent);
      postContainer.appendChild(postElement);

      // 입력창 비우기
      document.getElementById('post-title').value = '';
      document.getElementById('post-content').value = '';
    });
  }

  function createPostElement(title, content) {
    const postElement = document.createElement('div');
    postElement.classList.add('post');
    // 스타일을 JS에서 직접 부여하거나 CSS 파일에 .post 로 정의하세요.
    postElement.style.borderBottom = "1px solid #ccc";
    postElement.style.padding = "15px";
    postElement.style.position = "relative";
    postElement.style.marginBottom = "10px";

    const titleElement = document.createElement('h3');
    titleElement.textContent = title;

    const contentElement = document.createElement('p');
    contentElement.textContent = content;

    // --- 삭제 버튼 추가 ---
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '삭제';
    deleteBtn.style.position = "absolute";
    deleteBtn.style.right = "10px";
    deleteBtn.style.top = "10px";
    deleteBtn.style.backgroundColor = "#ff4d4d";
    deleteBtn.style.color = "white";
    deleteBtn.style.border = "none";
    deleteBtn.style.padding = "5px 10px";
    deleteBtn.style.cursor = "pointer";

    // 삭제 버튼 클릭 시 동작
    deleteBtn.addEventListener('click', () => {
      if (confirm('이 게시글을 삭제하시겠습니까?')) {
        postElement.remove();
      }
    });

    postElement.appendChild(titleElement);
    postElement.appendChild(contentElement);
    postElement.appendChild(deleteBtn);

    return postElement;
  }
});

// 5. ChatGPT API 기능 (기존 유지)
function chatGPT() {
  const api_key = "sk-LpwtgBuJ46vdLtNHQxyCT3Bl"; // 주의: 실제 사용 시 보안 유의
  const keywords = document.getElementById('keywords').value;
  $('#loading').show();

  const messages = [
    { role: 'system', content: 'You are a helpful assistant.' },
    { role: 'user', content: keywords + '에 대하여 최대한 도움이 되는 답변을 해줘.' },
  ];

  $.ajax({
    url: "https://api.openai.com/v1/chat/completions",
    method: 'POST',
    headers: {
      Authorization: "Bearer " + api_key + "bkFJVGC5YKqxjkjZ2jgvgkxp",
      'Content-Type': 'application/json',
    },
    data: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: messages,
      temperature: 0.5,
    }),
  }).then(function (response) {
    $('#loading').hide();
    let result = document.getElementById('result');
    let pre = document.createElement('pre');
    pre.innerHTML = "\n\n" + response.choices[0].message.content;
    result.appendChild(pre);
    document.getElementById('keywords').value = '';
  });
}