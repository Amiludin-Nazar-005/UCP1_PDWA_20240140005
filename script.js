// ===== GLOBAL VARIABLES =====
let members = [];

// ===== INDEX.HTML FUNCTIONS =====
function loadMembers() {
    return JSON.parse(localStorage.getItem('techMembers')) || [
        { id: 1, name: 'Asep Rahman', email: 'asep@mail.com', interest: 'Cybersecurity', date: '12/01/2024' },
        { id: 2, name: 'Dian Pratiwi', email: 'dian@gmail.com', interest: 'Web Development', date: '12/01/2024' },
        { id: 3, name: 'John Doe', email: 'john@tech.com', interest: 'Social Media', date: '12/01/2024' }
    ];
}

function displayMembers() {
    const tbody = document.getElementById('memberTableBody');
    const countBadge = document.getElementById('memberCount');
    
    if (!tbody) return;
    
    tbody.innerHTML = '';
    members.forEach((member, index) => {
        const row = `
            <tr>
                <th scope="row">${member.id}</th>
                <td><strong>${member.name}</strong></td>
                <td>${member.email}</td>
                <td>
                    <span class="badge bg-info">${member.interest}</span>
                    <br><small class="text-muted">${member.date || 'Baru'}</small>
                </td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="deleteMember(${index})" title="Hapus Anggota">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
    
    if (countBadge) {
        countBadge.textContent = `${members.length} Anggota`;
    }
}

window.deleteMember = function(index) {
    if (confirm(`Hapus anggota "${members[index].name}"?`)) {
        members.splice(index, 1);
        localStorage.setItem('techMembers', JSON.stringify(members));
        displayMembers();
        alert('✅ Anggota dihapus!');
    }
};

// ===== FORM & GALLERY FUNCTIONS (sama seperti sebelumnya) =====
function initForm() {
    const form = document.getElementById('memberForm');
    if (!form) return;
    
    members = loadMembers();
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const interest = document.getElementById('interest').value;
        
        const newMember = {
            id: members.length + 1,
            name, email, interest,
            date: new Date().toLocaleDateString('id-ID')
        };
        
        members.push(newMember);
        localStorage.setItem('techMembers', JSON.stringify(members));
        showResult(newMember);
        this.reset();
        alert(`✅ Terima kasih ${name}!\nID: ${newMember.id}`);
    });
}

function showResult(member) {
    const resultSection = document.getElementById('resultSection');
    if (!resultSection) return;
    
    document.getElementById('resultData').innerHTML = `
        <div class="col-12"><strong>ID:</strong> ${member.id}</div>
        <div class="col-12"><strong>Nama:</strong> ${member.name}</div>
        <div class="col-12"><strong>Email:</strong> ${member.email}</div>
        <div class="col-12"><strong>Bidang:</strong> <span class="badge bg-success">${member.interest}</span></div>
        <div class="col-12"><strong>Tanggal:</strong> ${member.date}</div>
    `;
    resultSection.style.display = 'block';
    resultSection.scrollIntoView({ behavior: 'smooth' });
}

function initGallery() {
    const galleryImage = document.getElementById('galleryImage');
    if (!galleryImage) return;
    
    window.changeImage = (index) => {
        const images = [
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop",
            "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=300&fit=crop",
            "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop"
        ];
        galleryImage.src = images[index];
    };
    
    window.toggleAudio = () => {
        const audio = document.getElementById('techAudio');
        const icon = document.getElementById('audioIcon');
        const text = document.getElementById('audioText');
        if (audio.paused) {
            audio.play();
            icon.className = 'fas fa-pause-circle me-2';
            text.textContent = 'Jeda';
        } else {
            audio.pause();
            icon.className = 'fas fa-play-circle me-2';
            text.textContent = 'Mainkan';
        }
    };
    
    window.showVideoInfo = () => alert('🎥 Video Tech Talk\n"JavaScript Modern 2024"\n⏱️ 15 menit');
    window.showAudioInfo = () => alert('🎧 Podcast\n"Tren Tech 2024"\n⏱️ 25 menit');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    members = loadMembers();
    
    if (document.getElementById('memberTableBody')) {
        displayMembers();
        setInterval(() => {
            const newMembers = loadMembers();
            if (newMembers.length !== members.length) {
                members = newMembers;
                displayMembers();
            }
        }, 2000);
    }
    
    initForm();
    initGallery();
});