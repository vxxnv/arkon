import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'motion/react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

const feedbackSchema = z.object({
  firstName: z.string().min(2, 'Минимум 2 символа'),
  lastName: z.string().min(2, 'Минимум 2 символа'),
  phone: z.string().min(10, 'Минимум 10 цифр'),
  email: z.string().email('Некорректный email').optional().or(z.literal('')),
  comment: z.string().optional(),
  consent: z.boolean().refine(val => val === true, 'Необходимо согласие')
});

type FeedbackFormValues = z.infer<typeof feedbackSchema>;

export default function FeedbackForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      consent: false
    }
  });

  const onSubmit = async (data: FeedbackFormValues) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Ошибка при отправке');
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      console.error(err);
      setError('Произошла ошибка при отправке. Попробуйте позже.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
      {isSuccess ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-12 text-center"
        >
          <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Заявка отправлена!</h3>
          <p className="text-gray-500">Мы свяжемся с вами в ближайшее время.</p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Фамилия *</label>
              <input 
                {...register('lastName')}
                placeholder="Иванов"
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 transition-all"
              />
              {errors.lastName && <p className="text-red-500 text-xs font-medium ml-1">{errors.lastName.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Имя *</label>
              <input 
                {...register('firstName')}
                placeholder="Иван"
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 transition-all"
              />
              {errors.firstName && <p className="text-red-500 text-xs font-medium ml-1">{errors.firstName.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Телефон *</label>
              <input 
                {...register('phone')}
                placeholder="+7 (___) ___-__-__"
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 transition-all"
              />
              {errors.phone && <p className="text-red-500 text-xs font-medium ml-1">{errors.phone.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Email</label>
              <input 
                {...register('email')}
                placeholder="example@mail.ru"
                className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 transition-all"
              />
              {errors.email && <p className="text-red-500 text-xs font-medium ml-1">{errors.email.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Комментарий</label>
            <textarea 
              {...register('comment')}
              placeholder="Опишите ваш проект..."
              rows={4}
              className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 transition-all resize-none"
            />
          </div>

          <div className="flex items-start gap-3">
            <input 
              type="checkbox"
              {...register('consent')}
              className="mt-1 w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
            />
            <label className="text-xs text-gray-500 leading-relaxed">
              Я даю согласие на обработку персональных данных. Подробнее об обработке данных в <a href="/privacy" className="text-orange-500 hover:underline">политике конфиденциальности</a>.
            </label>
          </div>
          {errors.consent && <p className="text-red-500 text-xs font-medium ml-1">{errors.consent.message}</p>}

          {error && (
            <div className="flex items-center gap-2 text-red-500 bg-red-50 p-4 rounded-xl">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
              />
            ) : (
              <>
                Отправить заявку
                <Send className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
