/* Video thí nghiệm thực tế (YouTube) — lấy từ các bài giảng PowerPoint của thầy. Khóa = id bài học. */
const VIDEOS = {
  '1.1': [
    { id: '-e1fxvZQHAI', t: 'Thí nghiệm khảo sát con lắc lò xo nằm ngang', en: 'Investigating a horizontal spring–mass oscillator',
      n: 'Quan sát vật chuyển động qua lại quanh vị trí cân bằng; so sánh với khái niệm dao động tuần hoàn.', ne: 'Watch the object move back and forth about the equilibrium position and compare it with periodic motion.' },
    { id: 'qt9NUug8ZGQ', t: 'Thí nghiệm về dao động (Vật lí 11, bộ KNTT)', en: 'Experiments on oscillation (Physics 11)',
      n: 'Các thí nghiệm mở đầu giúp nhận biết dao động là chuyển động qua lại quanh một vị trí cân bằng.', ne: 'Introductory experiments showing that oscillation is back-and-forth motion about an equilibrium position.' },
    { id: '2XIqfaDfpLI', t: 'Đồ thị dao động điều hòa', en: 'Graph of simple harmonic motion',
      n: 'Theo dõi li độ thay đổi theo thời gian và nhận ra dạng hình sin của đồ thị x – t.', ne: 'Follow displacement over time and recognise the sinusoidal x–t graph.' },
    { id: '6-IuGlgZkYs', t: 'Mối liên hệ giữa dao động điều hòa và chuyển động tròn đều', en: 'Simple harmonic motion and uniform circular motion',
      n: 'Hình chiếu của chuyển động tròn đều lên một đường kính là dao động điều hòa.', ne: 'The projection of uniform circular motion onto a diameter is simple harmonic motion.' }
  ],
  '1.2': [
    { id: 'Iuv24zcc5kI', t: 'Đo chu kì dao động của con lắc lò xo', en: 'Measuring the period of a spring–mass oscillator',
      n: 'Chú ý cách đo thời gian nhiều chu kì rồi chia để giảm sai số; thử nghĩ xem chu kì phụ thuộc vào đại lượng nào.', ne: 'Notice how timing several periods and dividing reduces error; think about what the period depends on.' }
  ],
  '1.4': [
    { id: 'HRcjtVa1LfM', t: 'Hoạt hình dao động tắt dần của con lắc lò xo', en: 'Animation of a damped spring oscillator',
      n: 'Biên độ giảm dần theo thời gian vì có lực cản.', ne: 'The amplitude decreases over time because of resistive forces.' },
    { id: '6xP0SCa481w', t: 'Hoạt động của đồng hồ quả lắc', en: 'How a pendulum clock works',
      n: 'Đồng hồ được cung cấp năng lượng bổ sung để duy trì dao động (dao động duy trì).', ne: 'The clock is supplied with extra energy to sustain its oscillation (maintained oscillation).' },
    { id: 'pTuOP7D9vMU', t: 'Thí nghiệm cộng hưởng cơ', en: 'Mechanical resonance experiment',
      n: 'Con lắc có tần số riêng bằng tần số cưỡng bức sẽ dao động với biên độ lớn nhất.', ne: 'The pendulum whose natural frequency matches the driving frequency oscillates with the largest amplitude.' },
    { id: 'Z5rKTagEsro', t: 'Năm con lắc ghép nối (dao động cưỡng bức)', en: 'Five coupled pendulums (forced oscillation)',
      n: 'Quan sát con lắc nào dao động mạnh nhất khi chịu tác dụng của ngoại lực tuần hoàn.', ne: 'Observe which pendulum swings most strongly under a periodic driving force.' },
    { id: 'j-zczJXSxnw', t: 'Sự cố sập cầu Tacoma Narrows (cộng hưởng)', en: 'Tacoma Narrows Bridge collapse (resonance)',
      n: 'Ví dụ thực tế về tác hại của hiện tượng cộng hưởng cơ.', ne: 'A real-life example of the harm resonance can cause.' }
  ],
  '2.2': [
    { id: 'VrZr4g3hYnE', t: 'Tính chất của sóng điện từ', en: 'Properties of electromagnetic waves',
      n: 'Video tiếng Anh: sóng điện từ truyền trong chân không, là sóng ngang với điện trường và từ trường vuông góc nhau.', ne: 'Electromagnetic waves travel in vacuum and are transverse, with perpendicular electric and magnetic fields.' }
  ],
  '2.3': [
    { id: 'TaFU41rfd90', t: 'Giao thoa sóng nước', en: 'Interference of water waves',
      n: 'Tìm các đường cực đại (gợn sáng) và cực tiểu (đứng yên) nằm xen kẽ giữa hai nguồn.', ne: 'Look for the alternating maximum and minimum lines between the two sources.' }
  ],
  '2.4': [
    { id: 'gbMCwntYCr4', t: 'Thí nghiệm sóng dừng', en: 'Standing-wave experiment',
      n: 'Xác định các nút (đứng yên) và bụng (biên độ cực đại) trên dây.', ne: 'Identify the nodes (fixed points) and antinodes (maximum amplitude) on the string.' },
    { id: '-gr7KmTOrx0', t: 'Standing Waves Part I: Demonstration', en: 'Standing Waves Part I: Demonstration',
      n: 'Video tiếng Anh: minh họa sóng dừng ở các tần số khác nhau; đếm số bụng ứng với mỗi tần số.', ne: 'English video: standing waves at different frequencies; count the antinodes at each frequency.' }
  ]
};
const ytUrl = id => `https://www.youtube.com/watch?v=${id}`;
function videoBlock(lessonId) {
  const vs = VIDEOS[lessonId]; if (!vs) return '';
  return `<section class="sec" id="sv"><h2>🎬 Video thí nghiệm thực tế</h2><p style="color:var(--mute)">Xem thí nghiệm thật để thấy hiện tượng trước khi làm bài tập. Video mở ở tab mới trên YouTube (cần Internet).</p><div class="vgrid">${vs.map(v => `<a class="vcard" target="_blank" rel="noopener" href="${ytUrl(v.id)}"><span class="vth"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" onerror="this.remove()"><span class="vplay">▶</span></span><span class="vtx"><b>${v.t}</b><span class="en2">${v.en}</span><small>👀 ${v.n}</small><span class="en2">${v.ne}</span></span></a>`).join('')}</div></section>`;
}
