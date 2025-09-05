import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, RichText, InspectorControls, ColorPalette } from '@wordpress/block-editor';
import { 
    TextControl, 
    PanelBody, 
    ToggleControl, 
    Button, 
    RangeControl,
    GradientPicker,
    TabPanel,
    __experimentalNumberControl as NumberControl
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import './style.scss';
import './editor.scss';

registerBlockType('xgenious/cta-sidebar', {
    edit: ({ attributes, setAttributes }) => {
        const { 
            badge,
            showBadge,
            badgeColor,
            badgeTextColor,
            icon,
            showIcon,
            title,
            titleColor,
            valueColor,
            description,
            descriptionColor,
            features,
            showFeatures,
            featuresColor,
            checkmarkColor,
            buttonText,
            buttonUrl,
            buttonBackgroundColor,
            buttonTextColor,
            buttonGradient,
            useButtonGradient,
            buttonHoverColor,
            trustText,
            showTrust,
            trustColor,
            backgroundColor,
            borderColor,
            borderWidth,
            borderRadius,
            shadowIntensity
        } = attributes;
        
        const blockProps = useBlockProps();

        const addFeature = () => {
            const newFeatures = [...features, {
                text: 'New feature',
                id: Date.now()
            }];
            setAttributes({ features: newFeatures });
        };

        const removeFeature = (index) => {
            const newFeatures = features.filter((_, i) => i !== index);
            setAttributes({ features: newFeatures });
        };

        const updateFeature = (index, value) => {
            const newFeatures = [...features];
            newFeatures[index].text = value;
            setAttributes({ features: newFeatures });
        };

        const cardStyle = {
            backgroundColor,
            borderColor,
            borderWidth: `${borderWidth}px`,
            borderRadius: `${borderRadius}px`,
            boxShadow: `0 2px 10px rgba(0,0,0,${shadowIntensity})`
        };

        const badgeStyle = {
            backgroundColor: badgeColor,
            color: badgeTextColor
        };

        const titleStyle = {
            color: titleColor
        };

        const descriptionStyle = {
            color: descriptionColor
        };

        const featuresStyle = {
            color: featuresColor
        };

        const buttonStyle = {
            background: useButtonGradient ? buttonGradient : buttonBackgroundColor,
            color: buttonTextColor
        };

        const trustStyle = {
            color: trustColor
        };

        return (
            <>
                <InspectorControls>
                    <PanelBody title={__('Badge Settings', 'xgcta')} initialOpen={true}>
                        <ToggleControl
                            label={__('Show Badge', 'xgcta')}
                            checked={showBadge}
                            onChange={(value) => setAttributes({ showBadge: value })}
                        />
                        {showBadge && (
                            <>
                                <TextControl
                                    label={__('Badge Text', 'xgcta')}
                                    value={badge}
                                    onChange={(value) => setAttributes({ badge: value })}
                                />
                                <p>{__('Badge Background Color', 'xgcta')}</p>
                                <ColorPalette
                                    value={badgeColor}
                                    onChange={(value) => setAttributes({ badgeColor: value })}
                                />
                                <p>{__('Badge Text Color', 'xgcta')}</p>
                                <ColorPalette
                                    value={badgeTextColor}
                                    onChange={(value) => setAttributes({ badgeTextColor: value })}
                                />
                            </>
                        )}
                    </PanelBody>

                    <PanelBody title={__('Icon Settings', 'xgcta')} initialOpen={false}>
                        <ToggleControl
                            label={__('Show Icon', 'xgcta')}
                            checked={showIcon}
                            onChange={(value) => setAttributes({ showIcon: value })}
                        />
                        {showIcon && (
                            <TextControl
                                label={__('Icon (Emoji or Text)', 'xgcta')}
                                value={icon}
                                onChange={(value) => setAttributes({ icon: value })}
                                placeholder="🎯"
                            />
                        )}
                    </PanelBody>

                    <PanelBody title={__('Text Colors', 'xgcta')} initialOpen={false}>
                        <p>{__('Title Color', 'xgcta')}</p>
                        <ColorPalette
                            value={titleColor}
                            onChange={(value) => setAttributes({ titleColor: value })}
                        />
                        <p>{__('Value Highlight Color', 'xgcta')}</p>
                        <ColorPalette
                            value={valueColor}
                            onChange={(value) => setAttributes({ valueColor: value })}
                        />
                        <p>{__('Description Color', 'xgcta')}</p>
                        <ColorPalette
                            value={descriptionColor}
                            onChange={(value) => setAttributes({ descriptionColor: value })}
                        />
                    </PanelBody>

                    <PanelBody title={__('Features Settings', 'xgcta')} initialOpen={false}>
                        <ToggleControl
                            label={__('Show Features List', 'xgcta')}
                            checked={showFeatures}
                            onChange={(value) => setAttributes({ showFeatures: value })}
                        />
                        {showFeatures && (
                            <>
                                <p>{__('Features Text Color', 'xgcta')}</p>
                                <ColorPalette
                                    value={featuresColor}
                                    onChange={(value) => setAttributes({ featuresColor: value })}
                                />
                                <p>{__('Checkmark Color', 'xgcta')}</p>
                                <ColorPalette
                                    value={checkmarkColor}
                                    onChange={(value) => setAttributes({ checkmarkColor: value })}
                                />
                                {features.map((feature, index) => (
                                    <div key={feature.id} style={{ marginBottom: '15px', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}>
                                        <TextControl
                                            label={__('Feature', 'xgcta') + ` ${index + 1}`}
                                            value={feature.text}
                                            onChange={(value) => updateFeature(index, value)}
                                        />
                                        {features.length > 1 && (
                                            <Button
                                                isDestructive
                                                onClick={() => removeFeature(index)}
                                                style={{ marginTop: '5px' }}
                                            >
                                                {__('Remove Feature', 'xgcta')}
                                            </Button>
                                        )}
                                    </div>
                                ))}
                                <Button isPrimary onClick={addFeature}>
                                    {__('Add Feature', 'xgcta')}
                                </Button>
                            </>
                        )}
                    </PanelBody>

                    <PanelBody title={__('Button Settings', 'xgcta')} initialOpen={false}>
                        <TextControl
                            label={__('Button Text', 'xgcta')}
                            value={buttonText}
                            onChange={(value) => setAttributes({ buttonText: value })}
                        />
                        <TextControl
                            label={__('Button URL', 'xgcta')}
                            value={buttonUrl}
                            onChange={(value) => setAttributes({ buttonUrl: value })}
                        />
                        <ToggleControl
                            label={__('Use Gradient Background', 'xgcta')}
                            checked={useButtonGradient}
                            onChange={(value) => setAttributes({ useButtonGradient: value })}
                        />
                        {useButtonGradient ? (
                            <GradientPicker
                                label={__('Button Background Gradient', 'xgcta')}
                                value={buttonGradient}
                                onChange={(value) => setAttributes({ buttonGradient: value })}
                            />
                        ) : (
                            <>
                                <p>{__('Button Background Color', 'xgcta')}</p>
                                <ColorPalette
                                    value={buttonBackgroundColor}
                                    onChange={(value) => setAttributes({ buttonBackgroundColor: value })}
                                />
                            </>
                        )}
                        <p>{__('Button Text Color', 'xgcta')}</p>
                        <ColorPalette
                            value={buttonTextColor}
                            onChange={(value) => setAttributes({ buttonTextColor: value })}
                        />
                    </PanelBody>

                    <PanelBody title={__('Trust Text Settings', 'xgcta')} initialOpen={false}>
                        <ToggleControl
                            label={__('Show Trust Text', 'xgcta')}
                            checked={showTrust}
                            onChange={(value) => setAttributes({ showTrust: value })}
                        />
                        {showTrust && (
                            <>
                                <TextControl
                                    label={__('Trust Text', 'xgcta')}
                                    value={trustText}
                                    onChange={(value) => setAttributes({ trustText: value })}
                                />
                                <p>{__('Trust Text Color', 'xgcta')}</p>
                                <ColorPalette
                                    value={trustColor}
                                    onChange={(value) => setAttributes({ trustColor: value })}
                                />
                            </>
                        )}
                    </PanelBody>

                    <PanelBody title={__('Card Appearance', 'xgcta')} initialOpen={false}>
                        <p>{__('Background Color', 'xgcta')}</p>
                        <ColorPalette
                            value={backgroundColor}
                            onChange={(value) => setAttributes({ backgroundColor: value })}
                        />
                        <p>{__('Border Color', 'xgcta')}</p>
                        <ColorPalette
                            value={borderColor}
                            onChange={(value) => setAttributes({ borderColor: value })}
                        />
                        <RangeControl
                            label={__('Border Width', 'xgcta')}
                            value={borderWidth}
                            onChange={(value) => setAttributes({ borderWidth: value })}
                            min={0}
                            max={10}
                        />
                        <RangeControl
                            label={__('Border Radius', 'xgcta')}
                            value={borderRadius}
                            onChange={(value) => setAttributes({ borderRadius: value })}
                            min={0}
                            max={30}
                        />
                        <RangeControl
                            label={__('Shadow Intensity', 'xgcta')}
                            value={shadowIntensity}
                            onChange={(value) => setAttributes({ shadowIntensity: value })}
                            min={0}
                            max={0.3}
                            step={0.01}
                        />
                    </PanelBody>
                </InspectorControls>
                
                <div {...blockProps}>
                    <div className="xgcta-sidebar-card" style={cardStyle}>
                        {showBadge && (
                            <span className="xgcta-sidebar-badge" style={badgeStyle}>
                                {badge}
                            </span>
                        )}
                        {showIcon && (
                            <div className="xgcta-sidebar-icon">
                                {icon}
                            </div>
                        )}
                        <RichText
                            tagName="h3"
                            className="xgcta-sidebar-title"
                            style={titleStyle}
                            value={title}
                            onChange={(value) => setAttributes({ title: value })}
                            placeholder={__('Enter title...', 'xgcta')}
                            allowedFormats={['core/bold', 'core/italic']}
                        />
                        <RichText
                            tagName="div"
                            className="xgcta-sidebar-description"
                            style={descriptionStyle}
                            value={description}
                            onChange={(value) => setAttributes({ description: value })}
                            placeholder={__('Enter description...', 'xgcta')}
                            multiline="p"
                            allowedFormats={['core/bold', 'core/italic', 'core/link']}
                        />
                        {showFeatures && (
                            <ul className="xgcta-sidebar-features" style={featuresStyle}>
                                {features.map((feature, index) => (
                                    <li key={feature.id} style={{ '--checkmark-color': checkmarkColor }}>
                                        {feature.text}
                                    </li>
                                ))}
                            </ul>
                        )}
                        <div className="xgcta-sidebar-btn-wrapper">
                            <a 
                                href={buttonUrl} 
                                className="xgcta-sidebar-btn"
                                style={buttonStyle}
                                onClick={(e) => e.preventDefault()}
                            >
                                {buttonText}
                            </a>
                        </div>
                        {showTrust && (
                            <div className="xgcta-sidebar-trust" style={trustStyle}>
                                {trustText}
                            </div>
                        )}
                    </div>
                </div>
            </>
        );
    },
    save: ({ attributes }) => {
        const { 
            badge,
            showBadge,
            badgeColor,
            badgeTextColor,
            icon,
            showIcon,
            title,
            titleColor,
            valueColor,
            description,
            descriptionColor,
            features,
            showFeatures,
            featuresColor,
            checkmarkColor,
            buttonText,
            buttonUrl,
            buttonBackgroundColor,
            buttonTextColor,
            buttonGradient,
            useButtonGradient,
            trustText,
            showTrust,
            trustColor,
            backgroundColor,
            borderColor,
            borderWidth,
            borderRadius,
            shadowIntensity
        } = attributes;
        
        const blockProps = useBlockProps.save();

        const cardStyle = {
            backgroundColor,
            borderColor,
            borderWidth: `${borderWidth}px`,
            borderRadius: `${borderRadius}px`,
            boxShadow: `0 2px 10px rgba(0,0,0,${shadowIntensity})`,
            '--value-color': valueColor,
            '--checkmark-color': checkmarkColor
        };

        const badgeStyle = {
            backgroundColor: badgeColor,
            color: badgeTextColor
        };

        const titleStyle = {
            color: titleColor
        };

        const descriptionStyle = {
            color: descriptionColor
        };

        const featuresStyle = {
            color: featuresColor
        };

        const buttonStyle = {
            background: useButtonGradient ? buttonGradient : buttonBackgroundColor,
            color: buttonTextColor
        };

        const trustStyle = {
            color: trustColor
        };

        return (
            <div {...blockProps}>
                <div className="xgcta-sidebar-card" style={cardStyle}>
                    {showBadge && (
                        <span className="xgcta-sidebar-badge" style={badgeStyle}>
                            {badge}
                        </span>
                    )}
                    {showIcon && (
                        <div className="xgcta-sidebar-icon">
                            {icon}
                        </div>
                    )}
                    <RichText.Content 
                        tagName="h3"
                        className="xgcta-sidebar-title"
                        style={titleStyle}
                        value={title}
                    />
                    <RichText.Content 
                        tagName="div"
                        className="xgcta-sidebar-description"
                        style={descriptionStyle}
                        value={description || "<p>Launch your on-demand platform in the Middle East today.</p>"}
                    />
                    {showFeatures && features.length > 0 && (
                        <ul className="xgcta-sidebar-features" style={featuresStyle}>
                            {features.map((feature) => (
                                <li key={feature.id}>
                                    {feature.text}
                                </li>
                            ))}
                        </ul>
                    )}
                    <div className="xgcta-sidebar-btn-wrapper">
                        <a 
                            href={buttonUrl} 
                            className="xgcta-sidebar-btn"
                            style={buttonStyle}
                        >
                            {buttonText}
                        </a>
                    </div>
                    {showTrust && (
                        <div className="xgcta-sidebar-trust" style={trustStyle}>
                            {trustText}
                        </div>
                    )}
                </div>
            </div>
        );
    }
});