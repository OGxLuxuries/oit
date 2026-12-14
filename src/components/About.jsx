import PropTypes from 'prop-types';

function About({data}) {
    return ( 
        <>
        <div className="About">
            <h2>{data.title}</h2>
            <h3>{data.description}</h3>
        </div>
        <div className="aboutQuote">
            <h4 className="quote">{data.quote}</h4>
            <h4>--{data.quoteAuthor}</h4>
        </div>
        
        </>
     );
}

About.propTypes = {
    data: PropTypes.shape({
        title: PropTypes.string,
        description: PropTypes.string,
        quote: PropTypes.string,
        quoteAuthor: PropTypes.string,
    }).isRequired,
};

export default About;