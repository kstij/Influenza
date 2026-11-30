import React from 'react';

const badges = [
{
  key: 'GDPR',
  content:
  <div className="relative w-16 h-16 md:w-20 md:h-20">
        <img
      src="https://ona.com/images/logos/gdpr.svg"
      alt="GDPR compliance badge"
      className="object-contain w-full h-full" />
    
      </div>

},
{
  key: 'SOC2',
  content:
  <span className="text-grey-800 text-[1.25rem] md:text-[1.5rem] font-medium text-center leading-tight whitespace-pre-line">
        SOC 2
      </span>

},
{
  key: 'Fortune500',
  content:
  <span className="text-grey-800 text-[1.25rem] md:text-[1.5rem] font-medium text-center leading-tight whitespace-pre-line">
        {`Fortune\n500`}
      </span>

},
{
  key: 'W3C',
  content:
  <div className="relative w-16 h-16 md:w-20 md:h-20">
        <img
      src="https://ona.com/images/logos/w3c.svg"
      alt="W3C compliance badge"
      className="object-contain w-full h-full" />
    
      </div>

}];


export default function EnterpriseSection() {
  return (
    <>
      <div className="h-16 md:h-40" />
      <section className="max-w-[1440px] mx-auto w-full px-5 md:px-10">
        <div className="flex flex-col gap-y-6 md:gap-y-8">
          <h2 className="text-[1.125rem] md:text-[1.375rem] font-normal tracking-[-0.029em] leading-[0.98]">
            Enterprise-ready.<br />
            <span className="text-grey-700">Compliant, certified, and trusted by Fortune 500 companies.</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {badges?.map((badge) =>
            <div key={badge?.key} className="flex flex-col gap-y-3">
                <figure className="enterprise-card w-full flex-1 overflow-hidden rounded-xl lg:rounded-2xl bg-white flex items-center justify-center px-7 py-[43px] border border-black/[0.08]">
                  {badge?.content}
                </figure>
              </div>
            )}
          </div>
        </div>
      </section>
    </>);

}