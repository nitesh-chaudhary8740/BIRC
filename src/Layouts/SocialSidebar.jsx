import React from 'react';
import { Facebook, Twitter, Youtube, Linkedin } from 'lucide-react';

const SocialSidebar = () => {
  return (
    <aside className="fixed right-0 bottom-1 -translate-y-1/2 z-[99999] flex flex-col shadow-2xl">
      <a 
        href="#" 
        target="_blank" 
        className="p-3 bg-[#1877F2] text-white hover:bg-white hover:text-[#1877F2] transition-all border-b border-white/20"
        title="Facebook"
      >
        <Facebook size={20} />
      </a>
      <a 
        href="#" 
        target="_blank" 
        className="p-3 bg-[#1DA1F2] text-white hover:bg-white hover:text-[#1DA1F2] transition-all border-b border-white/20"
        title="Twitter"
      >
        <Twitter size={20} />
      </a>
      <a 
        href="#" 
        target="_blank" 
        className="p-3 bg-[#FF0000] text-white hover:bg-white hover:text-[#FF0000] transition-all border-b border-white/20"
        title="YouTube"
      >
        <Youtube size={20} />
      </a>
      <a 
        href="#" 
        target="_blank" 
        className="p-3 bg-[#0077B5] text-white hover:bg-white hover:text-[#0077B5] transition-all"
        title="LinkedIn"
      >
        <Linkedin size={20} />
      </a>
    </aside>
  );
};

export default SocialSidebar;