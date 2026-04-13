import { HiOutlineStar } from 'react-icons/hi';

export default function Testimonial({ testimonial }: { testimonial: any }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex mb-4">
        {[1, 2, 3, 4, 5].map((star, index) => (
          <HiOutlineStar key={index} className="text-orange-500" />
        ))}
      </div>
      <p className="text-slate-700 mb-4 italic">" {testimonial.text} "</p>
      <div className="flex items-center">
        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-3">
          <span className="text-blue-600 font-bold">{testimonial.name.charAt(0)}</span>
        </div>
        <div>
          <h4 className="font-semibold text-blue-900">{testimonial.name}</h4>
          <p className="text-slate-500 text-sm">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}