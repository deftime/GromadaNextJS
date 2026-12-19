'use client'

import { ReactNode } from "react";
import { motion } from "motion/react";
import crossIcon from '@/assets/cross.svg';
import cls from '@/styles/modules/popup.module.scss';

type PopupProps = {
  children: ReactNode
  isOpen: boolean
  onClose: () => void
}

// Универсальный попап, который принимает внутри любой контент и полностью управляеться родителем

export function Popup({ children, isOpen, onClose }: PopupProps) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={cls.popupWrapper} onClick={onClose}>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ opacity: 0 }} className={cls.popup} onClick={(e) => e.stopPropagation()}>
        <img src={crossIcon.src} alt="close icon" className={cls.closeBtn} onClick={onClose} />
        {children}
      </motion.div>
    </motion.div>
  )
}