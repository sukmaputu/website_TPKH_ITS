<template>
  <section class="py-24 ">
    <div class="max-w-7xl mx-auto px-6 md:px-12">
      <div class="flex flex-col lg:flex-row gap-16">
        
        <div class="lg:w-2/5">
          <span class="inline-block px-3 py-1 rounded bg-[#f6f7a9] text-[#10184c] font-bold text-xs mb-6 uppercase tracking-widest">
            FAQ
          </span>
          
          <h2
            class="font-amarante text-5xl md:text-7xl tracking-widest uppercase select-none drop-shadow-md leading-[1.1]"
            style="
              background: linear-gradient(
                180deg,
                #cdebd6 0%,
                #e6f2a2 100%
              );
              -webkit-background-clip: text;
              background-clip: text;
              color: transparent;
            "
          >
            Frequently Asked Questions
          </h2>
          
          <p class="text-[#f6f7a9]/80 font-amarante mt-8 text-lg opacity-90 leading-relaxed max-w-sm italic">
            Still haven't found the answer? You can ask us directly here.
          </p>
          
          <button class="mt-8 px-10 py-4 bg-[#710096] border border-white/10 text-white rounded-xl font-amarante tracking-widest hover:bg-[#5ec5d4] transition-all duration-500 shadow-2xl hover:-translate-y-1">
            Contact us
          </button>
        </div>

        <div class="lg:w-3/5 divide-y divide-white/10 border-t border-white/10">
          <div v-for="(faq, index) in faqs" :key="index" class="overflow-hidden">
            <button 
              @click="toggle(index)"
              class="w-full py-7 flex justify-between items-center text-left group"
            >
              <span 
                class="font-amarante text-lg md:text-xl tracking-wider transition-colors duration-300"
                :class="activeIndex === index ? 'text-[#f6f7a9]' : 'text-gray-200 group-hover:text-[#5ec5d4]'"
              >
                {{ faq.question }}
              </span>
              <div 
                class="w-8 h-8 flex items-center justify-center rounded-full border border-white/10 transition-all duration-500"
                :class="{ 'rotate-180 bg-[#f6f7a9] border-[#f6f7a9]': activeIndex === index }"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  class="h-5 w-5 transition-colors"
                  :class="activeIndex === index ? 'text-[#10184c]' : 'text-[#a782ec]'"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            <transition
              @before-enter="beforeEnter"
              @enter="enter"
              @leave="leave"
            >
              <div v-if="activeIndex === index" class="overflow-hidden">
                <p class="pb-8 text-[#5ec5d4] font-light text-lg leading-relaxed pr-10">
                  {{ faq.answer }}
                </p>
              </div>
            </transition>
          </div>
        </div>

      </div>
    </div>
  </section>
<section class="py-24 bg-white relative overflow-hidden">
    <!-- Soft Glow Decoration -->
    <div class="absolute top-0 left-0 w-[500px] h-[500px] bg-[#5ec5d4] opacity-[0.1] blur-[120px] rounded-full -z-10"></div>
    <div class="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#a782ec] opacity-[0.1] blur-[100px] rounded-full -z-10"></div>

    <div class="max-w-7xl mx-auto px-6 md:px-12">
      <div class="flex flex-col lg:flex-row items-center gap-16">
        
        <!-- BAGIAN KIRI: FORM -->
        <div class="lg:w-1/2 w-full order-2 lg:order-1">
          <form @submit.prevent="handleSubmit" class="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
            <div class="space-y-5">
              
              <div class="space-y-2">
                <label class="block font-amarante text-[#10184c] text-xs uppercase tracking-[0.2em] ml-1">Nama Lengkap</label>
                <input 
                  v-model="formData.nama"
                  type="text" 
                  placeholder="John Doe"
                  class="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 text-[#10184c] placeholder:text-gray-400 focus:outline-none focus:border-[#5ec5d4] focus:ring-1 focus:ring-[#5ec5d4] transition-all duration-300 font-amarante"
                />
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div class="space-y-2">
                  <label class="block font-amarante text-[#10184c] text-xs uppercase tracking-[0.2em] ml-1">Nomor HP</label>
                  <input 
                    v-model="formData.phone"
                    type="tel" 
                    placeholder="08..."
                    class="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 text-[#10184c] placeholder:text-gray-400 focus:outline-none focus:border-[#a782ec] focus:ring-1 focus:ring-[#a782ec] transition-all duration-300 font-amarante"
                  />
                </div>
                <div class="space-y-2">
                  <label class="block font-amarante text-[#10184c] text-xs uppercase tracking-[0.2em] ml-1">Email</label>
                  <input 
                    v-model="formData.email"
                    type="email" 
                    placeholder="example@its.ac.id"
                    class="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 text-[#10184c] placeholder:text-gray-400 focus:outline-none focus:border-[#a782ec] focus:ring-1 focus:ring-[#a782ec] transition-all duration-300 font-amarante"
                  />
                </div>
              </div>

              <div class="space-y-2">
                <label class="block font-amarante text-[#10184c] text-xs uppercase tracking-[0.2em] ml-1">Text Area Feedback</label>
                <textarea 
                  v-model="formData.message"
                  rows="4" 
                  placeholder="Bagikan pendapatmu tentang TPKH ITS..."
                  class="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 text-[#10184c] placeholder:text-gray-400 focus:outline-none focus:border-[#5ec5d4] focus:ring-1 focus:ring-[#5ec5d4] transition-all duration-300 font-amarante resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                class="w-full mt-4 py-5 bg-[#710096] text-white font-amarante text-lg uppercase tracking-[0.3em] rounded-xl shadow-[0_10px_20px_rgba(113,0,150,0.2)] hover:bg-[#5ec5d4] hover:shadow-[#5ec5d4]/30 hover:-translate-y-1 transition-all duration-500"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>

        <!-- BAGIAN KANAN: TEKS -->
        <div class="lg:w-1/2 order-1 lg:order-2 text-center lg:text-left">
          <span class="inline-block px-4 py-1 rounded bg-[#f6f7a9] text-[#10184c] font-bold text-[10px] mb-6 uppercase tracking-[0.4em]">
            Get In Touch
          </span>
          
          <h2
            class="font-amarante text-5xl md:text-7xl lg:text-8xl tracking-widest uppercase select-none drop-shadow-md leading-[1.1]"
            style="
              background: linear-gradient(180deg, #a782ec 0%, #710096 100%);
              -webkit-background-clip: text;
              background-clip: text;
              color: transparent;
            "
          >
            Send Us <br /> Feedback
          </h2>
          
          <div class="mt-10 space-y-6">
            <p class="text-[#10184c]/60 font-amarante text-lg md:text-xl tracking-widest leading-relaxed max-w-md mx-auto lg:mx-0 italic">
              Your feedback helps us create a better environment for all TPKH members.
            </p>            
            <p class="text-[#10184c]/40 font-amarante text-sm uppercase tracking-[0.3em]">
              at TPKH ITS Organization
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue';

const activeIndex = ref(null);

const faqs = ref([
  { 
    question: "So, what is this event actually about?", 
    answer: "TPKH ITS event aims to foster community growth and spiritual connection through various cultural and educational activities designed for the students." 
  },
  { 
    question: "When and where is it happening?", 
    answer: "The event will be held at the ITS Campus area. Exact locations for specific sessions will be updated on our social media platforms." 
  },
  { 
    question: "Why is it called Mark 1.5?", 
    answer: "Mark 1.5 signifies a transformative phase in our organization, representing progress and a new milestone in our development journey." 
  },
  { 
    question: "What's the theme of the event?", 
    answer: "The theme focuses on 'Synergy in Diversity', blending traditional values with modern innovation to create a balanced student environment." 
  },
  { 
    question: "Who's allowed to join the event?", 
    answer: "This event is primarily for TPKH members and ITS students, but several open sessions are available for the general public." 
  }
]);

const toggle = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index;
};

const beforeEnter = (el) => {
  el.style.height = '0';
};

const enter = (el) => {
  el.style.height = el.scrollHeight + 'px';
  el.style.transition = 'height 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
};

const leave = (el) => {
  el.style.height = '0';
  el.style.transition = 'height 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
};

const formData = reactive({
  nama: '',
  phone: '',
  email: '',
  message: ''
});

const handleSubmit = () => {
  console.log('Feedback submitted:', formData);
  alert('Terima kasih atas feedback anda!');
  formData.nama = '';
  formData.phone = '';
  formData.email = '';
  formData.message = '';
};
</script>

<style scoped>
.font-amarante {
  font-family: 'Amarante', cursive;
}

input:-webkit-autofill,
input:-webkit-autofill:hover, 
input:-webkit-autofill:focus {
  -webkit-text-fill-color: white;
  -webkit-box-shadow: 0 0 0px 1000px #10184c inset;
  transition: background-color 5000s ease-in-out 0s;
}
</style>