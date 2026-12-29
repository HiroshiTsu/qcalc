# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,768、ページの関数の一番上の関数 1,825、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25079 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33308 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32303 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26499 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6013 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34231 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24823 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27954 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30088 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15146 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37093 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18531 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27169 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23908 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10000 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21214 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35382 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22901 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21986 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18754 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12524 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23700 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31896 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28390 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19318 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35077 | 146 | tools | 0480-tools-1.js |
| revShells | 18010 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18274 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5309 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15850 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12694 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2950 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11742 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2455 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28571 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9108 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2917 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28684 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32175 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 61 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2246 | 8 | 2 | setPage, settingsChanged |
| sugData | 13886 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39293 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5935 | 4 | 2 | commit, commitWork |
| stopping | 5935 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39358 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1936 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2035 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| livePending | 1963 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3750 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5935 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13207 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13886 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37987 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38601 | 1 | 2 | fileSaved, saveText |
| S | 966 | 81 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 31 | 1 | applyNumFmt |
| engineReady | 3750 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2455 | 6 | 1 | applyDualKeys |
| keysFolded | 2499 | 6 | 1 | foldKeys |
| rpnKeys | 2410 | 5 | 1 | buildKeypad |
| histTouching | 1978 | 4 | 1 | histTouchEnd |
| digitsSeen | 29504 | 4 | 1 | digitsMark |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2095 | 3 | 1 | bindPinch |
| engineName | 37499 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| liveRes | 1963 | 2 | 1 | showPreview |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3750 | 2 | 1 | exprChanged |
| busyTimer | 5935 | 2 | 1 | commitWork |
| flashTimer | 6306 | 2 | 1 | flashRecorded |
| iRad | 16264 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 895 | 1 | — | 0040-settings.js |
| clampText | 896 | 1 | — | 0040-settings.js |
| textFactor | 897 | 1 | — | 0040-settings.js |
| textScale | 898 | 1 | — | 0040-settings.js |
| histScale | 899 | 1 | — | 0040-settings.js |
| wrapMode | 907 | 1 | — | 0040-settings.js |
| wrapChars | 908 | 1 | — | 0040-settings.js |
| applyWrap | 909 | 5 | — | 0040-settings.js |
| applyTextSize | 918 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 934 | 5 | refitT | 0040-settings.js |
| setTextFactor | 941 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1017 | 4 | — | 0050-number-format.js |
| localeFormat | 1024 | 11 | — | 0050-number-format.js |
| groupLike | 1042 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1057 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1099 | 14 | — | 0050-number-format.js |
| isDigit | 1113 | 1 | — | 0050-number-format.js |
| dotInComma | 1115 | 1 | — | 0050-number-format.js |
| ungroupDots | 1121 | 5 | — | 0050-number-format.js |
| unApart | 1129 | 1 | — | 0050-number-format.js |
| toInternal | 1130 | 12 | — | 0050-number-format.js |
| basedPoint | 1143 | 1 | — | 0050-number-format.js |
| toDisplay | 1148 | 1 | — | 0050-number-format.js |
| answerDisplay | 1150 | 1 | — | 0050-number-format.js |
| withSigns | 1151 | 7 | — | 0050-number-format.js |
| displayed | 1158 | 8 | — | 0050-number-format.js |
| mathSource | 1183 | 13 | — | 0050-number-format.js |
| commaMath | 1197 | 17 | — | 0050-number-format.js |
| decSign | 1215 | 1 | — | 0050-number-format.js |
| digitSpaces | 1227 | 27 | — | 0050-number-format.js |
| groupedRun | 1257 | 11 | — | 0050-number-format.js |
| barsProblem | 1271 | 5 | — | 0050-number-format.js |
| givenExpr | 1278 | 4 | — | 0050-number-format.js |
| formatProblem | 1283 | 39 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1335 | 8 | — | 0060-pro.js |
| proOffered | 1343 | 1 | — | 0060-pro.js |
| hasPro | 1344 | 1 | — | 0060-pro.js |
| proGate | 1415 | 6 | — | 0060-pro.js |
| maxPrecision | 1421 | 1 | — | 0060-pro.js |
| try3dLeft | 1431 | 4 | — | 0060-pro.js |
| can3d | 1435 | 1 | — | 0060-pro.js |
| may3d | 1437 | 1 | — | 0060-pro.js |
| open3dOk | 1439 | 6 | — | 0060-pro.js |
| startTry3d | 1445 | 6 | — | 0060-pro.js |
| endTry3d | 1452 | 7 | — | 0060-pro.js |
| showTry3d | 1459 | 1 | — | 0060-pro.js |
| trycadLeft | 1464 | 1 | — | 0060-pro.js |
| trycadMark | 1468 | 1 | — | 0060-pro.js |
| trycadWasOn | 1469 | 1 | — | 0060-pro.js |
| cadOk | 1470 | 12 | — | 0060-pro.js |
| endTrycad | 1482 | 6 | — | 0060-pro.js |
| left3d | 1490 | 6 | — | 0060-pro.js |
| reviewApi | 1520 | 4 | — | 0060-pro.js |
| reviewRec | 1524 | 1 | — | 0060-pro.js |
| installTime | 1532 | 6 | — | 0060-pro.js |
| reviewWhy | 1539 | 22 | — | 0060-pro.js |
| reviewMoment | 1562 | 6 | — | 0060-pro.js |
| askReview | 1568 | 6 | — | 0060-pro.js |
| reviewNote | 1574 | 1 | — | 0060-pro.js |
| noteUse | 1580 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1585 | 9 | — | 0060-pro.js |
| reviewDone | 1595 | 7 | — | 0060-pro.js |
| decimalsOnly | 1609 | 1 | — | 0060-pro.js |
| withFraction | 1611 | 1 | — | 0060-pro.js |
| optsFor | 1612 | 4 | — | 0060-pro.js |
| addNotes | 1619 | 4 | — | 0060-pro.js |
| exactBeside | 1626 | 4 | — | 0060-pro.js |
| plainerForms | 1630 | 19 | — | 0060-pro.js |
| engineOpts | 1649 | 7 | — | 0060-pro.js |
| timeLimit | 1681 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1699 | 14 | — | 0070-history.js |
| histLineCheck | 1741 | 16 | — | 0070-history.js |
| validAnsNo | 1757 | 1 | — | 0070-history.js |
| histNoOf | 1775 | 1 | — | 0070-history.js |
| numberLines | 1778 | 6 | histNo | 0070-history.js |
| ansSkip | 1793 | 1 | — | 0070-history.js |
| setAnsNos | 1802 | 4 | ansNos | 0070-history.js |
| ansOf | 1808 | 13 | — | 0070-history.js |
| ansFollowHistory | 1823 | 9 | — | 0070-history.js |
| ansOfNow | 1833 | 7 | — | 0070-history.js |
| keepAsAns | 1842 | 15 | — | 0070-history.js |
| ansAgain | 1857 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1880 | 6 | — | 0070-history.js |
| ansNowAt | 1887 | 6 | — | 0070-history.js |
| toAsk | 1908 | 1 | — | 0070-history.js |
| askUses | 1909 | 16 | — | 0070-history.js |
| saveHistoryNow | 1926 | 1 | — | 0070-history.js |
| trimHistory | 1929 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1989 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1995 | 1 | — | 0080-elements-1.js |
| histUser | 1996 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1997 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2023 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2038 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2049 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2071 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2077 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2096 | 1 | — | 0080-elements-1.js |
| pinchApply | 2099 | 9 | — | 0080-elements-1.js |
| freezeLong | 2112 | 9 | — | 0080-elements-1.js |
| thawLong | 2121 | 1 | — | 0080-elements-1.js |
| bindPinch | 2122 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2232 | 1 | — | 0080-elements-1.js |
| makeKey | 2271 | 46 | — | 0080-elements-1.js |
| bindPress | 2320 | 25 | — | 0080-elements-1.js |
| openVarPop | 2348 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2360 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2366 | 1 | — | 0080-elements-1.js |
| symPage | 2370 | 23 | — | 0080-elements-1.js |
| symFields | 2394 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2411 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2457 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2480 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2481 | 12 | — | 0080-elements-1.js |
| foldKeys | 2500 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2516 | 35 | — | 0080-elements-1.js |
| setPage | 2551 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2564 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2577 | 9 | — | 0080-elements-1.js |
| progOn | 2597 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2598 | 4 | — | 0080-elements-1.js |
| progType | 2603 | 7 | — | 0080-elements-1.js |
| progInt | 2611 | 5 | — | 0080-elements-1.js |
| progParts | 2616 | 11 | — | 0080-elements-1.js |
| progBand | 2628 | 10 | progEl | 0080-elements-1.js |
| progSave | 2638 | 1 | — | 0080-elements-1.js |
| rpnClean | 2654 | 10 | — | 0080-elements-1.js |
| rpnItem | 2665 | 8 | — | 0080-elements-1.js |
| rpnLine | 2674 | 1 | — | 0080-elements-1.js |
| rpnFill | 2676 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2683 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2690 | 1 | — | 0080-elements-1.js |
| rpnSave | 2692 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2693 | 1 | — | 0080-elements-1.js |
| rpnKey | 2697 | 7 | — | 0080-elements-1.js |
| rpnArg | 2707 | 14 | — | 0080-elements-1.js |
| rpnWork | 2724 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2734 | 1 | — | 0080-elements-1.js |
| rpnTake | 2735 | 16 | — | 0080-elements-1.js |
| rpnOp | 2751 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2776 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2787 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2798 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2804 | 7 | — | 0080-elements-1.js |
| rpnShown | 2815 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2828 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2857 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2860 | 6 | — | 0080-elements-1.js |
| progRefresh | 2867 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2872 | 37 | — | 0080-elements-1.js |
| offerUndo | 2918 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2923 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2941 | 6 | — | 0080-elements-1.js |
| nfOpts | 2951 | 1 | — | 0080-elements-1.js |
| tgt | 2955 | 1 | — | 0080-elements-1.js |
| boxed | 2955 | 1 | — | 0080-elements-1.js |
| targetChanged | 2958 | 1 | — | 0080-elements-1.js |
| boxSelected | 2960 | 1 | — | 0080-elements-1.js |
| stepOver | 2962 | 1 | — | 0080-elements-1.js |
| insert | 2963 | 34 | — | 0080-elements-1.js |
| naturalKey | 3002 | 17 | — | 0080-elements-1.js |
| naturalMove | 3021 | 11 | — | 0080-elements-1.js |
| mlOn | 3040 | 1 | — | 0080-elements-1.js |
| mlSetup | 3051 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3082 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3084 | 1 | — | 0080-elements-1.js |
| mlFromField | 3088 | 22 | — | 0080-elements-1.js |
| mlPlain | 3110 | 5 | — | 0080-elements-1.js |
| mlChanged | 3117 | 9 | — | 0080-elements-1.js |
| mlText | 3126 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3127 | 2 | — | 0080-elements-1.js |
| mlWords | 3130 | 5 | — | 0080-elements-1.js |
| mlInsert | 3136 | 14 | — | 0080-elements-1.js |
| mlAction | 3151 | 8 | — | 0080-elements-1.js |
| action | 3159 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3249 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3368 | 14 | — | 0080-elements-1.js |
| autosize | 3382 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3404 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3411 | 15 | — | 0080-elements-1.js |
| revealX | 3426 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3449 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3484 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3485 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3521 | 1 | — | 0086-key-modes.js |
| kmParen | 3523 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3529 | 5 | — | 0086-key-modes.js |
| kmBuild | 3534 | 12 | — | 0086-key-modes.js |
| firstModes | 3555 | 5 | — | 0086-key-modes.js |
| kmTitle | 3568 | 1 | — | 0086-key-modes.js |
| kmChoose | 3569 | 5 | — | 0086-key-modes.js |
| kmSet | 3574 | 4 | — | 0086-key-modes.js |
| kmSync | 3579 | 23 | — | 0086-key-modes.js |
| kmLeave | 3603 | 1 | — | 0086-key-modes.js |
| focusExpr | 3604 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3618 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3638 | 9 | — | 0090-elements-2.js |
| givenRead | 3654 | 61 | — | 0090-elements-2.js |
| stopped | 3716 | 1 | — | 0090-elements-2.js |
| partOnly | 3718 | 14 | — | 0090-elements-2.js |
| leftOver | 3733 | 4 | — | 0090-elements-2.js |
| normalizeField | 3740 | 7 | — | 0090-elements-2.js |
| draftNow | 3752 | 1 | — | 0090-elements-2.js |
| noteField | 3757 | 9 | — | 0090-elements-2.js |
| stepField | 3766 | 13 | — | 0090-elements-2.js |
| syncTyping | 3818 | 1 | — | 0090-elements-2.js |
| widthsNow | 3823 | 1 | — | 0090-elements-2.js |
| exprChanged | 3826 | 22 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3850 | 1 | — | 0090-elements-2.js |
| asRead | 3851 | 1 | — | 0090-elements-2.js |
| treeProblem | 3859 | 28 | — | 0090-elements-2.js |
| isOpen | 3888 | 1 | — | 0090-elements-2.js |
| updateMathView | 3892 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3925 | 9 | — | 0090-elements-2.js |
| mathMarks | 3937 | 9 | — | 0090-elements-2.js |
| naturalSource | 3952 | 8 | — | 0090-elements-2.js |
| revealAt | 3960 | 10 | — | 0090-elements-2.js |
| revealIn | 3971 | 5 | — | 0090-elements-2.js |
| inputNotes | 4022 | 72 | — | 0090-elements-2.js |
| withNotes | 4096 | 10 | — | 0090-elements-2.js |
| previewFor | 4108 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4133 | 9 | — | 0090-elements-2.js |
| previewRefs | 4145 | 9 | — | 0090-elements-2.js |
| stopPreview | 4156 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4157 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4196 | 17 | — | 0090-elements-2.js |
| resultOf | 4215 | 1 | — | 0090-elements-2.js |
| shownText | 4216 | 6 | — | 0090-elements-2.js |
| displayResult | 4222 | 7 | — | 0090-elements-2.js |
| typedAgain | 4233 | 5 | — | 0090-elements-2.js |
| copyResultText | 4238 | 5 | — | 0090-elements-2.js |
| latexOf | 4246 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4280 | 20 | — | 0090-elements-2.js |
| ungroupText | 4302 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4308 | 4 | — | 0090-elements-2.js |
| resultText | 4312 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4323 | 40 | — | 0090-elements-2.js |
| supText | 4376 | 1 | — | 0090-elements-2.js |
| topApprox | 4378 | 13 | — | 0090-elements-2.js |
| answerWords | 4394 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4402 | 1 | — | 0090-elements-2.js |
| solved | 4403 | 1 | — | 0090-elements-2.js |
| resultLines | 4412 | 7 | — | 0090-elements-2.js |
| hasUnits | 4420 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4428 | 7 | — | 0090-elements-2.js |
| numberNodes | 4438 | 41 | — | 0090-elements-2.js |
| plainInto | 4480 | 14 | — | 0090-elements-2.js |
| groupText | 4500 | 14 | — | 0090-elements-2.js |
| mathWords | 4518 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4582 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4613 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4650 | 13 | — | 0090-elements-2.js |
| showResult | 4664 | 9 | — | 0090-elements-2.js |
| nearFit | 4673 | 12 | — | 0090-elements-2.js |
| showOnly | 4685 | 20 | — | 0090-elements-2.js |
| showReply | 4705 | 1 | — | 0090-elements-2.js |
| fitLines | 4708 | 37 | — | 0090-elements-2.js |
| isMathWord | 4748 | 1 | — | 0090-elements-2.js |
| mathResult | 4751 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4966 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4967 | 6 | — | 0090-elements-2.js |
| argName | 5053 | 8 | — | 0090-elements-2.js |
| argNames | 5061 | 1 | — | 0090-elements-2.js |
| kindText | 5062 | 7 | — | 0090-elements-2.js |
| localMessage | 5071 | 16 | — | 0090-elements-2.js |
| sayable | 5095 | 1 | — | 0090-elements-2.js |
| POLE | 5096 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5097 | 1 | — | 0090-elements-2.js |
| typedCall | 5099 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5103 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5114 | 1 | — | 0100-giac-1.js |
| casKind | 5118 | 4 | — | 0100-giac-1.js |
| lateReply | 5122 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5124 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5137 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5138 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5148 | 7 | — | 0100-giac-1.js |
| casHint | 5156 | 13 | — | 0100-giac-1.js |
| casLoad | 5172 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5176 | 9 | — | 0100-giac-1.js |
| casFailText | 5187 | 1 | — | 0100-giac-1.js |
| casPlain | 5194 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5195 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5200 | 6 | — | 0100-giac-1.js |
| casChecks | 5209 | 1 | — | 0100-giac-1.js |
| casSame | 5210 | 1 | — | 0100-giac-1.js |
| casClose | 5210 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5211 | 1 | — | 0100-giac-1.js |
| casCheck | 5211 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5218 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5248 | 21 | — | 0100-giac-1.js |
| casAngled | 5274 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5280 | 16 | — | 0100-giac-1.js |
| casSigned | 5299 | 9 | — | 0100-giac-1.js |
| casTry | 5309 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5457 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5480 | 65 | — | 0100-giac-1.js |
| whyNone | 5546 | 6 | — | 0100-giac-1.js |
| topArgs | 5553 | 10 | — | 0100-giac-1.js |
| orderNote | 5565 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5568 | 1 | — | 0100-giac-1.js |
| engineForm | 5569 | 1 | — | 0100-giac-1.js |
| exactAgain | 5580 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5591 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5629 | 15 | — | 0100-giac-1.js |
| quantityName | 5644 | 1 | — | 0100-giac-1.js |
| dimText | 5646 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5658 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5668 | 11 | — | 0100-giac-1.js |
| targetOf | 5680 | 19 | — | 0100-giac-1.js |
| dimSum | 5700 | 1 | — | 0100-giac-1.js |
| powersOf | 5701 | 1 | — | 0100-giac-1.js |
| sourceOf | 5703 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5722 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5723 | 1 | — | 0100-giac-1.js |
| otherKind | 5724 | 1 | — | 0100-giac-1.js |
| nearKind | 5727 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5785 | 25 | — | 0100-giac-1.js |
| showPreview | 5818 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5830 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5831 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5832 | 39 | — | 0100-giac-1.js |
| inchHint | 5874 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5888 | 1 | — | 0100-giac-1.js |
| symbolNote | 5891 | 21 | — | 0100-giac-1.js |
| inNote | 5913 | 4 | — | 0100-giac-1.js |
| inchNote | 5917 | 10 | — | 0100-giac-1.js |
| cutMessage | 5928 | 6 | — | 0100-giac-1.js |
| STARTING | 5935 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5950 | 1 | — | 0100-giac-1.js |
| fieldStep | 5951 | 1 | — | 0100-giac-1.js |
| later | 5952 | 1 | — | 0100-giac-1.js |
| waits | 5953 | 1 | — | 0100-giac-1.js |
| commit | 5974 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5993 | 5 | — | 0100-giac-1.js |
| unanswered | 6000 | 7 | — | 0100-giac-1.js |
| exactCame | 6010 | 3 | — | 0100-giac-1.js |
| commitWork | 6013 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6298 | 1 | — | 0100-giac-1.js |
| keptStale | 6299 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6303 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6307 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6318 | 11 | — | 0100-giac-1.js |
| keepLine | 6329 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6370 | 20 | — | 0100-giac-1.js |
| releaseKept | 6392 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6424 | 1 | — | 0100-giac-1.js |
| keptCut | 6431 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6482 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6507 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6540 | 16 | — | 0100-giac-1.js |
| definitionKept | 6558 | 23 | — | 0100-giac-1.js |
| definitionMade | 6581 | 11 | — | 0100-giac-1.js |
| setInput | 6592 | 12 | — | 0100-giac-1.js |
| hasAns | 6610 | 1 | — | 0110-giac-2.js |
| ansResolved | 6611 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6632 | 7 | — | 0110-giac-2.js |
| announce | 6664 | 7 | — | 0110-giac-2.js |
| formBoxes | 6697 | 1 | — | 0110-giac-2.js |
| cfRow | 6699 | 1 | — | 0110-giac-2.js |
| cfCol | 6700 | 1 | — | 0110-giac-2.js |
| cfOp | 6701 | 1 | — | 0110-giac-2.js |
| cfBig | 6702 | 1 | — | 0110-giac-2.js |
| cfT | 6703 | 1 | — | 0110-giac-2.js |
| cfLbl | 6704 | 1 | — | 0110-giac-2.js |
| textWidth | 6804 | 1 | — | 0110-giac-2.js |
| cfTeX | 6806 | 1 | — | 0110-giac-2.js |
| renderTeX | 6807 | 4 | — | 0110-giac-2.js |
| scanBox | 6815 | 11 | — | 0110-giac-2.js |
| boxText | 6827 | 5 | — | 0110-giac-2.js |
| asUnknown | 6835 | 5 | — | 0110-giac-2.js |
| formUnknown | 6843 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6845 | 9 | — | 0110-giac-2.js |
| formVar | 6855 | 5 | — | 0110-giac-2.js |
| formValue | 6860 | 10 | — | 0110-giac-2.js |
| eqNames | 6871 | 4 | — | 0110-giac-2.js |
| countEq | 6875 | 1 | — | 0110-giac-2.js |
| formProblems | 6877 | 36 | — | 0110-giac-2.js |
| formMissing | 6914 | 9 | — | 0110-giac-2.js |
| openForm | 6924 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7047 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7109 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7133 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7183 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7187 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7222 | 7 | — | 0110-giac-2.js |
| showCellPos | 7229 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7234 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7263 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7273 | 1 | — | 0110-giac-2.js |
| buildEquations | 7274 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7308 | 2 | — | 0110-giac-2.js |
| removeEquation | 7310 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7321 | 6 | — | 0110-giac-2.js |
| eqSide | 7328 | 5 | — | 0110-giac-2.js |
| solveExpr | 7333 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7347 | 4 | — | 0110-giac-2.js |
| closeForm | 7351 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7363 | 4 | — | 0110-giac-2.js |
| focusBox | 7370 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7379 | 11 | — | 0110-giac-2.js |
| formEnter | 7393 | 17 | — | 0110-giac-2.js |
| formChanged | 7410 | 68 | — | 0110-giac-2.js |
| revealResult | 7482 | 14 | — | 0110-giac-2.js |
| formInsert | 7497 | 17 | — | 0110-giac-2.js |
| formCalculate | 7514 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7547 | 8 | — | 0110-giac-2.js |
| formRestore | 7555 | 8 | — | 0110-giac-2.js |
| formRemember | 7564 | 19 | — | 0110-giac-2.js |
| keepDraft | 7586 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7591 | 5 | — | 0110-giac-2.js |
| formStep | 7597 | 14 | — | 0110-giac-2.js |
| formClear | 7611 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7622 | 23 | — | 0110-giac-2.js |
| matrixCells | 7646 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7656 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7669 | 8 | — | 0110-giac-2.js |
| tableIn | 7686 | 18 | — | 0110-giac-2.js |
| splitRow | 7704 | 1 | — | 0110-giac-2.js |
| pasteValue | 7720 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7728 | 10 | — | 0110-giac-2.js |
| pastedValues | 7739 | 7 | — | 0110-giac-2.js |
| pastedCells | 7747 | 8 | — | 0110-giac-2.js |
| pasteText | 7757 | 6 | — | 0110-giac-2.js |
| clipApi | 7766 | 1 | — | 0110-giac-2.js |
| clipShow | 7769 | 4 | — | 0110-giac-2.js |
| clipLook | 7773 | 8 | — | 0110-giac-2.js |
| clipPaste | 7781 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7794 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7863 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7872 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7901 | 27 | — | 0110-giac-2.js |
| parseBlock | 7929 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7943 | 21 | — | 0110-giac-2.js |
| formPaste | 7964 | 28 | — | 0110-giac-2.js |
| splitTop | 7994 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8005 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8048 | 9 | — | 0110-giac-2.js |
| hasX | 8063 | 1 | — | 0110-giac-2.js |
| r6 | 8064 | 1 | — | 0110-giac-2.js |
| eqVars | 8065 | 4 | — | 0110-giac-2.js |
| formGraphable | 8069 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8089 | 12 | — | 0110-giac-2.js |
| around | 8101 | 1 | — | 0110-giac-2.js |
| pairText | 8103 | 1 | — | 0110-giac-2.js |
| formGraph | 8104 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8188 | 11 | — | 0120-giac-3.js |
| plotSystem | 8200 | 15 | — | 0120-giac-3.js |
| matrixRows | 8226 | 15 | — | 0120-giac-3.js |
| graphRoute | 8241 | 39 | — | 0120-giac-3.js |
| graphOf | 8280 | 23 | — | 0120-giac-3.js |
| graphLabel | 8304 | 2 | — | 0120-giac-3.js |
| plottable | 8311 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8320 | 1 | — | 0120-giac-3.js |
| beforeClose | 8322 | 4 | — | 0120-giac-3.js |
| selectBox | 8328 | 17 | — | 0120-giac-3.js |
| firstPart | 8347 | 1 | — | 0120-giac-3.js |
| referenceParts | 8361 | 1 | — | 0120-giac-3.js |
| referenceText | 8362 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8363 | 1 | — | 0120-giac-3.js |
| lineRefs | 8365 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8366 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8393 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8415 | 1 | — | 0120-giac-3.js |
| asValue | 8418 | 1 | — | 0120-giac-3.js |
| refsPut | 8420 | 23 | — | 0120-giac-3.js |
| putAns | 8449 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8460 | 1 | — | 0120-giac-3.js |
| isOwnName | 8471 | 1 | — | 0120-giac-3.js |
| ansApart | 8472 | 1 | — | 0120-giac-3.js |
| ansFixed | 8473 | 12 | — | 0120-giac-3.js |
| ansNot | 8485 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8499 | 1 | — | 0120-giac-3.js |
| hasConstant | 8532 | 4 | — | 0120-giac-3.js |
| rowValue | 8537 | 9 | — | 0120-giac-3.js |
| wrapValue | 8551 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8554 | 7 | — | 0120-giac-3.js |
| roundHowText | 8562 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8568 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8574 | 1 | — | 0120-giac-3.js |
| sureZeros | 8579 | 6 | — | 0120-giac-3.js |
| endsOf | 8586 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8590 | 1 | — | 0120-giac-3.js |
| farFrom | 8592 | 8 | — | 0120-giac-3.js |
| halfUlp | 8601 | 1 | — | 0120-giac-3.js |
| keptValue | 8609 | 11 | — | 0120-giac-3.js |
| applyUnc | 8622 | 1 | — | 0120-giac-3.js |
| settlePM | 8627 | 1 | — | 0120-giac-3.js |
| settleUnc | 8632 | 24 | — | 0120-giac-3.js |
| pmRight | 8673 | 1 | — | 0120-giac-3.js |
| lossKind | 8674 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8689 | 1 | — | 0120-giac-3.js |
| lossFound | 8693 | 18 | — | 0120-giac-3.js |
| settleLoss | 8713 | 35 | — | 0120-giac-3.js |
| lossPreview | 8750 | 6 | — | 0120-giac-3.js |
| decParts | 8758 | 1 | — | 0120-giac-3.js |
| sigDigits | 8760 | 1 | — | 0120-giac-3.js |
| roundSig | 8762 | 1 | — | 0120-giac-3.js |
| decAgree | 8764 | 1 | — | 0120-giac-3.js |
| curPrecision | 8766 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8770 | 1 | — | 0120-giac-3.js |
| ansBack | 8786 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8803 | 1 | — | 0120-giac-3.js |
| bigGet | 8809 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8812 | 1 | — | 0120-giac-3.js |
| bigTried | 8813 | 1 | — | 0120-giac-3.js |
| hpGet | 8814 | 1 | — | 0120-giac-3.js |
| selUnc | 8818 | 5 | — | 0120-giac-3.js |
| lineUsable | 8824 | 1 | — | 0120-giac-3.js |
| refApprox | 8826 | 7 | — | 0120-giac-3.js |
| refineRefs | 8837 | 36 | — | 0120-giac-3.js |
| askExact | 8883 | 8 | — | 0120-giac-3.js |
| askValue | 8891 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8907 | 23 | — | 0120-giac-3.js |
| knowSure | 8932 | 26 | — | 0120-giac-3.js |
| sureRefs | 8959 | 6 | — | 0120-giac-3.js |
| lineAgain | 8970 | 1 | — | 0120-giac-3.js |
| ungrouped | 8971 | 1 | — | 0120-giac-3.js |
| bigExact | 8972 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9013 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9025 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9031 | 4 | — | 0120-giac-3.js |
| insertResult | 9036 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9075 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9084 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9086 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9092 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9093 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9101 | 1 | — | 0120-giac-3.js |
| renderHistory | 9109 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9148 | 6 | — | 0120-giac-3.js |
| drawOlder | 9154 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9172 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9176 | 12 | — | 0120-giac-3.js |
| historyItem | 9189 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9252 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9278 | 16 | — | 0120-giac-3.js |
| oneItems | 9301 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9302 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9303 | 11 | — | 0120-giac-3.js |
| oneLines | 9314 | 14 | — | 0120-giac-3.js |
| edgeFade | 9330 | 6 | — | 0120-giac-3.js |
| fadeSel | 9340 | 1 | — | 0120-giac-3.js |
| fadesIn | 9341 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9354 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9367 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9398 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9450 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9451 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9459 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9494 | 1 | — | 0120-giac-3.js |
| historyMenu | 9495 | 93 | — | 0120-giac-3.js |
| functionOfX | 9590 | 8 | — | 0120-giac-3.js |
| outerParens | 9599 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9614 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9673 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9683 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9695 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9710 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9715 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9728 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9730 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9743 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9746 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9767 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9773 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9774 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9781 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9811 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9812 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9816 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9834 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9952 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 10000 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10191 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10253 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10288 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10309 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11423 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11437 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11440 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11446 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11447 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11464 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11468 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11469 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11481 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11491 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11553 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11593 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11726 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11768 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11775 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11776 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11788 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11789 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11790 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11791 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11797 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11823 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11837 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11844 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11860 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11929 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11971 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11980 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11989 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11998 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12008 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12024 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12032 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12038 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12054 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 12059 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12071 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12072 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12074 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12077 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12083 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12096 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12097 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12099 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12106 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12127 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12138 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12149 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12170 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12180 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12190 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12197 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12205 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12206 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12255 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12259 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12269 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12318 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12336 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12337 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12338 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12339 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12342 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12347 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12354 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12357 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12370 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12372 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12383 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12391 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12419 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12421 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12435 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12451 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12485 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12499 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12506 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12507 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12519 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12524 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12686 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12696 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12714 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12723 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12744 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12750 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12771 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12777 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12787 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12802 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12835 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12840 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12879 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12909 | 4 | — | 0150-a-line-of-the.js |
| layers | 12913 | 17 | — | 0150-a-line-of-the.js |
| panel | 12932 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12977 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13052 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13083 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13100 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13151 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13181 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13208 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13213 | 14 | — | 0160-examples.js |
| runStarter | 13227 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13237 | 1 | — | 0160-examples.js |
| useExample | 13379 | 4 | — | 0160-examples.js |
| openExamples | 13383 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13419 | 8 | — | 0170-catalogs.js |
| readCatalog | 13434 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13500 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13508 | 7 | — | 0170-catalogs.js |
| catName | 13556 | 1 | — | 0170-catalogs.js |
| openCatalog | 13726 | 67 | — | 0170-catalogs.js |
| localName | 13798 | 8 | — | 0170-catalogs.js |
| catalogRow | 13806 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13846 | 6 | — | 0170-catalogs.js |
| argSep | 13854 | 1 | — | 0170-catalogs.js |
| syntaxText | 13855 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13866 | 4 | — | 0170-catalogs.js |
| useItem | 13870 | 5 | — | 0170-catalogs.js |
| unitText | 13913 | 5 | — | 0170-catalogs.js |
| loadSugData | 13918 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13925 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13953 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13969 | 15 | — | 0170-catalogs.js |
| unitsIn | 13986 | 14 | — | 0170-catalogs.js |
| unitNote | 14000 | 1 | — | 0170-catalogs.js |
| conversionChips | 14040 | 13 | — | 0170-catalogs.js |
| nameChips | 14055 | 40 | — | 0170-catalogs.js |
| unitCategory | 14096 | 4 | — | 0170-catalogs.js |
| showSuggest | 14100 | 11 | — | 0170-catalogs.js |
| applySuggest | 14112 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14139 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14181 | 62 | — | 0170-catalogs.js |
| argContext | 14249 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14267 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14304 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14336 | 1 | — | 0180-plot.js |
| topParts | 14338 | 12 | — | 0180-plot.js |
| topEquals | 14351 | 9 | — | 0180-plot.js |
| polarText | 14361 | 1 | — | 0180-plot.js |
| lineItems | 14363 | 28 | — | 0180-plot.js |
| equal2dKey | 14395 | 1 | — | 0180-plot.js |
| equal2dFor | 14396 | 9 | — | 0180-plot.js |
| plotItems | 14405 | 7 | — | 0180-plot.js |
| itemDefines | 14415 | 1 | — | 0180-plot.js |
| boxKind | 14430 | 1 | — | 0180-plot.js |
| tRange | 14432 | 1 | — | 0180-plot.js |
| sampleCurve | 14434 | 28 | — | 0180-plot.js |
| marchCells | 14464 | 48 | — | 0180-plot.js |
| gridAxis | 14512 | 1 | — | 0180-plot.js |
| computeImplicit | 14514 | 50 | — | 0180-plot.js |
| implicitWindow | 14565 | 8 | — | 0180-plot.js |
| shownExpr | 14576 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14588 | 1 | — | 0190-sliders.js |
| fkLetters | 14591 | 4 | — | 0190-sliders.js |
| sliderLetters | 14595 | 10 | — | 0190-sliders.js |
| withSliders | 14606 | 4 | — | 0190-sliders.js |
| sliderOf | 14613 | 9 | — | 0190-sliders.js |
| sliderSet | 14622 | 5 | — | 0190-sliders.js |
| sliderValues | 14627 | 5 | — | 0190-sliders.js |
| sliderShown | 14632 | 1 | — | 0190-sliders.js |
| sliderBox | 14635 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14763 | 22 | — | 0190-sliders.js |
| sliderGif | 14787 | 39 | — | 0190-sliders.js |
| frameWithBand | 14827 | 12 | — | 0190-sliders.js |
| closedCurve | 14841 | 6 | — | 0190-sliders.js |
| selfCrossings | 14853 | 35 | — | 0190-sliders.js |
| crossesItself | 14888 | 40 | — | 0190-sliders.js |
| polarCover | 14937 | 42 | — | 0190-sliders.js |
| overlapShare | 14979 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15019 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15050 | 1 | — | 0190-sliders.js |
| curveValue | 15051 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15072 | 23 | — | 0190-sliders.js |
| computeCurves | 15095 | 12 | — | 0190-sliders.js |
| curvesBox | 15108 | 8 | — | 0190-sliders.js |
| drawCurves | 15116 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15136 | 10 | — | 0190-sliders.js |
| openPlot | 15146 | 213 | — | 0190-sliders.js |
| openPlotWith | 15367 | 30 | — | 0190-sliders.js |
| askEngine | 15402 | 4 | — | 0190-sliders.js |
| askNumber | 15411 | 4 | — | 0190-sliders.js |
| askText | 15417 | 1 | — | 0190-sliders.js |
| withoutC | 15421 | 8 | — | 0190-sliders.js |
| applyPending | 15430 | 45 | — | 0190-sliders.js |
| compute | 15475 | 98 | — | 0190-sliders.js |
| autoView | 15573 | 50 | — | 0190-sliders.js |
| ctlRoom | 15624 | 4 | — | 0190-sliders.js |
| withoutRoom | 15629 | 5 | — | 0190-sliders.js |
| gifRoom | 15635 | 5 | — | 0190-sliders.js |
| niceStep | 15640 | 6 | — | 0190-sliders.js |
| fmt | 15647 | 7 | — | 0190-sliders.js |
| gridValues | 15656 | 8 | — | 0190-sliders.js |
| viewOk | 15665 | 4 | — | 0190-sliders.js |
| draw | 15669 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15780 | 27 | — | 0190-sliders.js |
| shortValue | 15809 | 10 | — | 0190-sliders.js |
| zoom | 15819 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15850 | 134 | — | 0190-sliders.js |
| showPoint | 15984 | 22 | — | 0190-sliders.js |
| setItems | 16007 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16039 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16087 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16088 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16093 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16112 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16116 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16117 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16132 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16161 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16175 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16200 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16262 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16267 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16268 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16270 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16274 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16286 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16300 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16306 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16315 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16341 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16359 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16383 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16395 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16404 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16407 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16409 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16417 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16437 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16460 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16468 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16470 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16484 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16510 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16512 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16518 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16540 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16542 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16562 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16585 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16591 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16598 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16620 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16651 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16657 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16667 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16699 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16719 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16721 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16731 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16749 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16757 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16764 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16781 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16793 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16806 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16808 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16813 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16819 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16820 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16822 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16823 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16830 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16840 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16848 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16900 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16921 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16926 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16934 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16949 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16981 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17050 | 65 | — | 0230-area.js |
| syncAreaBox | 17116 | 8 | — | 0230-area.js |
| setAreaOpen | 17126 | 11 | — | 0230-area.js |
| revToggled | 17139 | 11 | — | 0230-area.js |
| revFailed | 17158 | 6 | — | 0230-area.js |
| revLit | 17164 | 1 | — | 0230-area.js |
| revTo3d | 17165 | 25 | — | 0230-area.js |
| revHint | 17192 | 13 | — | 0230-area.js |
| revReady | 17207 | 7 | — | 0230-area.js |
| buildShapes | 17218 | 27 | — | 0230-area.js |
| buildShapes2d | 17245 | 1 | — | 0230-area.js |
| drawShape2d | 17248 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17260 | 23 | — | 0230-area.js |
| areaG | 17283 | 1 | — | 0230-area.js |
| areaTyped | 17287 | 1 | — | 0230-area.js |
| areaPairChanged | 17288 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17360 | 16 | — | 0230-area.js |
| findCrossings | 17380 | 44 | — | 0230-area.js |
| crossingsOver | 17427 | 12 | — | 0230-area.js |
| short | 17440 | 1 | — | 0230-area.js |
| splitRoots | 17442 | 8 | — | 0230-area.js |
| computeArea | 17453 | 12 | — | 0230-area.js |
| areaNotDrawn | 17466 | 10 | — | 0230-area.js |
| areaKey | 17477 | 4 | — | 0230-area.js |
| showAreaMode | 17481 | 7 | — | 0230-area.js |
| setAreaMode | 17488 | 11 | — | 0230-area.js |
| revealArea | 17500 | 9 | — | 0230-area.js |
| computeAreaOnly | 17510 | 95 | — | 0230-area.js |
| seriesY | 17607 | 11 | — | 0230-area.js |
| drawArea | 17618 | 88 | — | 0230-area.js |
| fmtK | 17707 | 5 | — | 0230-area.js |
| revState | 17713 | 4 | — | 0230-area.js |
| revUndoable | 17717 | 12 | — | 0230-area.js |
| revRestore | 17729 | 7 | — | 0230-area.js |
| revOpen | 17737 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17756 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17757 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17759 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17764 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17776 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17779 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17792 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17807 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17856 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17863 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17870 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17881 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17904 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17925 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17939 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17949 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17953 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18008 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18010 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18156 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18183 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18274 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18420 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18452 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18465 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18481 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18482 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18484 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18496 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18509 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18516 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18520 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18531 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18737 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18754 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18920 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18938 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18941 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18965 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18985 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18992 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19017 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19030 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19096 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19209 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19244 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19257 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19287 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19309 | 1 | — | 0260-volume.js |
| shapeTo3d | 19311 | 7 | — | 0260-volume.js |
| buildVolume3d | 19318 | 146 | — | 0260-volume.js |
| volumeAuto | 19466 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19478 | 7 | — | 0260-volume.js |
| drawSphere | 19487 | 26 | — | 0260-volume.js |
| clearVolume | 19514 | 8 | — | 0260-volume.js |
| setVolumeShade | 19524 | 15 | — | 0260-volume.js |
| solidNow | 19547 | 7 | — | 0260-volume.js |
| showSolidValues | 19554 | 17 | — | 0260-volume.js |
| solidRefresh | 19572 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19577 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19584 | 30 | — | 0260-volume.js |
| volumeSetup | 19615 | 10 | — | 0260-volume.js |
| realRegion | 19635 | 10 | — | 0260-volume.js |
| findRealRegion | 19645 | 58 | — | 0260-volume.js |
| signChanges | 19704 | 9 | — | 0260-volume.js |
| polar | 19713 | 1 | — | 0260-volume.js |
| regionExpr | 19716 | 6 | — | 0260-volume.js |
| regionNumeric | 19724 | 10 | — | 0260-volume.js |
| regionDigits | 19735 | 1 | — | 0260-volume.js |
| regionExact | 19741 | 1 | — | 0260-volume.js |
| regionIntegral | 19744 | 8 | — | 0260-volume.js |
| aboutValue | 19753 | 1 | — | 0260-volume.js |
| computeVolume | 19756 | 32 | — | 0260-volume.js |
| encOffer | 19791 | 9 | — | 0260-volume.js |
| computeSurface | 19802 | 71 | — | 0260-volume.js |
| encD | 19896 | 1 | — | 0260-volume.js |
| encGrid | 19898 | 5 | — | 0260-volume.js |
| encParts | 19904 | 22 | — | 0260-volume.js |
| encEdge | 19928 | 14 | — | 0260-volume.js |
| nearSimples | 19943 | 12 | — | 0260-volume.js |
| nearSimple | 19955 | 1 | — | 0260-volume.js |
| shiftSq | 19957 | 1 | — | 0260-volume.js |
| encValues | 19959 | 1 | — | 0260-volume.js |
| encRound | 19961 | 39 | — | 0260-volume.js |
| encRect | 20002 | 33 | — | 0260-volume.js |
| encSum | 20037 | 28 | — | 0260-volume.js |
| encNumeric | 20067 | 6 | — | 0260-volume.js |
| encText | 20074 | 12 | — | 0260-volume.js |
| encExpr | 20088 | 13 | — | 0260-volume.js |
| encIntegral | 20103 | 20 | — | 0260-volume.js |
| encRegion | 20126 | 34 | — | 0260-volume.js |
| computeEnclosed | 20161 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20251 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20252 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20265 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20277 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20298 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20300 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20400 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20473 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20490 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20490 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20492 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20500 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20515 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20523 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20529 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20564 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20574 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20586 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20670 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20676 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20685 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20764 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20766 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20775 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20800 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20831 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20897 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20917 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20930 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20941 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20942 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20948 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21006 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21007 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21007 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21008 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21009 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21010 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21011 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21048 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21062 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21063 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21069 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21093 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21102 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21137 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21144 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21147 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21154 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21172 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21179 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21207 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21213 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21214 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21404 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21417 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21467 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21475 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21491 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21525 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21543 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21544 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21551 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21557 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21569 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21574 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21589 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21608 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21629 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21679 | 10 | — | 0290-3d-plot-1.js |
| labText | 21690 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21693 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21694 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21705 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21720 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21725 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21744 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21759 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21788 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21790 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21792 | 1 | — | 0290-3d-plot-1.js |
| digits | 21794 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21804 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21808 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21815 | 29 | — | 0290-3d-plot-1.js |
| digText | 21845 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21854 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21856 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21858 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21862 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21874 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21954 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21963 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21979 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21986 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22159 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22186 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22215 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22236 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22248 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22261 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22274 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22332 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22335 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22364 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22442 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22473 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22514 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22559 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22566 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22572 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22581 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22586 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22592 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22593 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22594 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22598 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22599 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22600 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22608 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22660 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22684 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22741 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22771 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22804 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22828 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22835 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22894 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22901 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23112 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23131 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23174 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23177 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23178 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23180 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23184 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23190 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23305 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23354 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23374 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23509 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23522 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23579 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23700 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23865 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23908 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24109 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24130 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24132 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24143 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24162 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24193 | 1 | — | 0310-3d-plot-3.js |
| pp | 24195 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24198 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24205 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24215 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24222 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24260 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24300 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24308 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24315 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24345 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24347 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24354 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24371 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24385 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24460 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24575 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24645 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24674 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24727 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24752 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24811 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24823 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25075 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25079 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25866 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25879 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25900 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25931 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26151 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26152 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26154 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26163 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26164 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26166 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26169 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26170 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26176 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26187 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26188 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26201 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26234 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26248 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26268 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26291 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26315 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26335 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26352 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26357 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26363 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26377 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26378 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26395 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26421 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26435 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26459 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26472 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26499 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27043 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27049 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27053 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27054 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27055 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27061 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27080 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27138 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27142 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27148 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27156 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27169 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27374 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27431 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27434 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27437 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27438 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27439 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27465 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27472 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27484 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27493 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27513 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27536 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27542 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27546 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27565 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27603 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27647 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27681 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27683 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27684 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27690 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27692 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27704 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27717 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27729 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27740 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27759 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27772 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27794 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27801 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27813 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27818 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27863 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27891 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27906 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27954 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28202 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28227 | 14 | — | 0380-user-definitions.js |
| noteNames | 28242 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28261 | 8 | — | 0380-user-definitions.js |
| noArgument | 28270 | 1 | — | 0380-user-definitions.js |
| savedForm | 28272 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28277 | 30 | — | 0380-user-definitions.js |
| renameDef | 28311 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28322 | 5 | — | 0380-user-definitions.js |
| defsNow | 28367 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28373 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28389 | 1 | — | 0380-user-definitions.js |
| openDefs | 28390 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28545 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28553 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28572 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28600 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28610 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28611 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28620 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28631 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28641 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28685 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28706 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28718 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28731 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28744 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28745 | 28 | — | 0400-history-search-selection.js |
| selKey | 28778 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28779 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28803 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28828 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28836 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28865 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28872 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28886 | 15 | — | 0400-history-search-selection.js |
| selMore | 28901 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28974 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28979 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28991 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28992 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29008 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29017 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29047 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29061 | 7 | — | 0410-memory-keys.js |
| showMemory | 29068 | 12 | — | 0410-memory-keys.js |
| memOp | 29086 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29106 | 1 | — | 0410-memory-keys.js |
| memRecall | 29115 | 3 | — | 0410-memory-keys.js |
| memAdd | 29120 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29190 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29205 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29222 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29227 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29244 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29254 | 5 | — | 0420-what-is-new.js |
| CARDS | 29261 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29269 | 5 | — | 0420-what-is-new.js |
| closeNews | 29276 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29277 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29321 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29344 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29345 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29348 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29359 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29361 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29389 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29395 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29403 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29408 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29417 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29467 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29469 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29485 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29495 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29505 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29513 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29515 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29536 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29558 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29576 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29585 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29602 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29605 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29611 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29620 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29630 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29641 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29666 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29670 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29677 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29698 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29699 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29713 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29719 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29725 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29740 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29844 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29851 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29879 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29885 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29894 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29901 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29908 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29914 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29919 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29924 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29925 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29926 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29935 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29940 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29951 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29958 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29982 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29985 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 30002 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30033 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30043 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30048 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30051 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30054 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30058 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30069 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30088 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30310 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30327 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30329 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30337 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30341 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30348 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30357 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30364 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30371 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30394 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30395 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30399 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30411 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30425 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30487 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30520 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30607 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30624 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30629 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30635 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30673 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30675 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30677 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30680 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30687 | 1 | — | 0440-everyday-calculations.js |
| grown | 30690 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30692 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30772 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30774 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30814 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30821 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30823 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30824 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30826 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30826 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30828 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30830 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30833 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30837 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30837 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30839 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30840 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30841 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30843 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30845 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30858 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30862 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30863 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30867 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30926 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30936 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30946 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31044 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31118 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31167 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31244 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31288 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31298 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31358 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31365 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31367 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31387 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31388 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31389 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31391 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31394 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31395 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31441 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31456 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31460 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31466 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31472 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31519 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31535 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31537 | 5 | — | 0460-statistics-1.js |
| statNum | 31543 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31558 | 5 | — | 0460-statistics-1.js |
| statVal | 31567 | 4 | — | 0460-statistics-1.js |
| statPlain | 31579 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31590 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31602 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31614 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31627 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31634 | 4 | — | 0460-statistics-1.js |
| statMedian | 31644 | 1 | — | 0460-statistics-1.js |
| statSum | 31648 | 5 | — | 0460-statistics-1.js |
| statOne | 31654 | 17 | — | 0460-statistics-1.js |
| allSame | 31674 | 1 | — | 0460-statistics-1.js |
| statLine | 31677 | 17 | — | 0460-statistics-1.js |
| statR2 | 31696 | 10 | — | 0460-statistics-1.js |
| statModels | 31707 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31824 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31838 | 1 | — | 0460-statistics-1.js |
| notePut | 31839 | 1 | — | 0460-statistics-1.js |
| noteSum | 31840 | 1 | — | 0460-statistics-1.js |
| cellPut | 31843 | 1 | — | 0460-statistics-1.js |
| cellSum | 31844 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31845 | 21 | — | 0460-statistics-1.js |
| slipKey | 31894 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31896 | 155 | — | 0460-statistics-1.js |
| importDecode | 32068 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32086 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32107 | 7 | — | 0460-statistics-1.js |
| importParse | 32115 | 33 | — | 0460-statistics-1.js |
| importFailText | 32148 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32162 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32177 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32253 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32277 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32283 | 2 | — | 0460-statistics-1.js |
| noteWord | 32287 | 1 | — | 0460-statistics-1.js |
| noteUses | 32289 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32303 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33016 | 9 | — | 0470-statistics-2.js |
| DISTS | 33026 | 7 | — | 0470-statistics-2.js |
| distCheck | 33035 | 7 | — | 0470-statistics-2.js |
| distPdf | 33043 | 14 | — | 0470-statistics-2.js |
| distMoments | 33078 | 7 | — | 0470-statistics-2.js |
| distRange | 33085 | 8 | — | 0470-statistics-2.js |
| distExpr | 33099 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33114 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33134 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33177 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33205 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33221 | 8 | — | 0470-statistics-2.js |
| tickNum | 33229 | 1 | — | 0470-statistics-2.js |
| binStep | 33233 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33244 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33246 | 1 | — | 0470-statistics-2.js |
| statsNow | 33252 | 1 | — | 0470-statistics-2.js |
| statsWith | 33259 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33271 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33294 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33308 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34062 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34068 | 5 | — | 0470-statistics-2.js |
| unitKind | 34086 | 1 | — | 0470-statistics-2.js |
| convUnits | 34089 | 1 | — | 0470-statistics-2.js |
| unitShort | 34091 | 1 | — | 0470-statistics-2.js |
| unitName | 34093 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34095 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34096 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34098 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34100 | 4 | — | 0470-statistics-2.js |
| plainText | 34110 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34112 | 6 | — | 0470-statistics-2.js |
| currencySign | 34119 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34126 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34132 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34134 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34137 | 1 | — | 0470-statistics-2.js |
| unitParts | 34139 | 13 | — | 0470-statistics-2.js |
| unitWords | 34153 | 1 | — | 0470-statistics-2.js |
| unitFind | 34155 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34177 | 33 | — | 0470-statistics-2.js |
| openConverter | 34212 | 5 | — | 0470-statistics-2.js |
| convertPane | 34224 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34231 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34693 | 6 | — | 0480-tools-1.js |
| toolTexts | 34704 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34717 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34726 | 4 | — | 0480-tools-1.js |
| toolMoment | 34735 | 1 | — | 0480-tools-1.js |
| toolCopy | 34736 | 1 | — | 0480-tools-1.js |
| toolKeep | 34737 | 1 | — | 0480-tools-1.js |
| toolMemo | 34739 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34740 | 1 | — | 0480-tools-1.js |
| itApi | 34741 | 8 | — | 0480-tools-1.js |
| loadCAD | 34750 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34756 | 4 | — | 0480-tools-1.js |
| cadApi | 34760 | 12 | — | 0480-tools-1.js |
| openCAD | 34772 | 4 | — | 0480-tools-1.js |
| pickCad | 34778 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34803 | 8 | — | 0480-tools-1.js |
| cadArrived | 34811 | 26 | — | 0480-tools-1.js |
| loadAR | 34838 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34841 | 4 | — | 0480-tools-1.js |
| arApi | 34847 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34854 | 3 | — | 0480-tools-1.js |
| loadTech | 34860 | 4 | — | 0480-tools-1.js |
| jsonOf | 34864 | 1 | — | 0480-tools-1.js |
| techApi | 34865 | 23 | — | 0480-tools-1.js |
| openTech | 34888 | 3 | — | 0480-tools-1.js |
| openToolLine | 34892 | 1 | — | 0480-tools-1.js |
| itKindOf | 34897 | 17 | — | 0480-tools-1.js |
| itWork | 34914 | 4 | — | 0480-tools-1.js |
| itPreview | 34919 | 8 | — | 0480-tools-1.js |
| itCommit | 34928 | 13 | — | 0480-tools-1.js |
| updateItBand | 34944 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34960 | 3 | — | 0480-tools-1.js |
| useTool | 34963 | 12 | — | 0480-tools-1.js |
| toolRow | 34975 | 5 | — | 0480-tools-1.js |
| openTools | 34981 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35049 | 2 | — | 0480-tools-1.js |
| PV | 35052 | 23 | — | 0480-tools-1.js |
| PHYS | 35077 | 146 | — | 0480-tools-1.js |
| typedSig | 35225 | 8 | — | 0480-tools-1.js |
| sigRound | 35237 | 17 | — | 0480-tools-1.js |
| unitShow | 35255 | 1 | — | 0480-tools-1.js |
| supNum | 35256 | 1 | — | 0480-tools-1.js |
| unitDim | 35259 | 8 | — | 0480-tools-1.js |
| closedExpr | 35270 | 1 | — | 0480-tools-1.js |
| physValue | 35271 | 16 | — | 0480-tools-1.js |
| physParse | 35288 | 6 | — | 0480-tools-1.js |
| physAsk | 35307 | 1 | — | 0480-tools-1.js |
| physGate | 35309 | 21 | — | 0480-tools-1.js |
| physSolve | 35330 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35382 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35579 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35580 | 1 | — | 0480-tools-1.js |
| prRng | 35583 | 5 | — | 0480-tools-1.js |
| prGcd | 35588 | 1 | — | 0480-tools-1.js |
| prQ | 35589 | 1 | — | 0480-tools-1.js |
| prQtext | 35590 | 1 | — | 0480-tools-1.js |
| prPoly | 35593 | 9 | — | 0480-tools-1.js |
| prMake | 35603 | 75 | — | 0480-tools-1.js |
| prSteps | 35679 | 1 | — | 0480-tools-1.js |
| prAsk | 35680 | 6 | — | 0480-tools-1.js |
| prAnswer | 35687 | 8 | — | 0480-tools-1.js |
| prParts | 35696 | 7 | — | 0480-tools-1.js |
| prJudge | 35704 | 23 | — | 0480-tools-1.js |
| prHint | 35728 | 11 | — | 0480-tools-1.js |
| prRedo | 35739 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35740 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35741 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35745 | 2 | — | 0480-tools-1.js |
| prIsIT | 35747 | 1 | — | 0480-tools-1.js |
| prSub | 35748 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35749 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35750 | 76 | — | 0480-tools-1.js |
| prAskIT | 35826 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35852 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35864 | 18 | — | 0480-tools-1.js |
| prHintIT | 35883 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35911 | 32 | — | 0480-tools-1.js |
| itGoName | 36059 | 6 | — | 0490-tools-2.js |
| itGo | 36065 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36070 | 23 | — | 0490-tools-2.js |
| openITIndex | 36093 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36107 | 13 | — | 0490-tools-2.js |
| prPrint | 36120 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36130 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36240 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36324 | 1 | — | 0490-tools-2.js |
| cardOf | 36333 | 1 | — | 0490-tools-2.js |
| levelName | 36334 | 1 | — | 0490-tools-2.js |
| openLearn | 36335 | 31 | — | 0490-tools-2.js |
| cardGraph | 36367 | 37 | — | 0490-tools-2.js |
| cardExample | 36408 | 18 | — | 0490-tools-2.js |
| cardSection | 36426 | 1 | — | 0490-tools-2.js |
| symLearned | 36443 | 1 | — | 0490-tools-2.js |
| symDictInto | 36444 | 25 | — | 0490-tools-2.js |
| symExample | 36473 | 7 | — | 0490-tools-2.js |
| symSlider | 36481 | 28 | — | 0490-tools-2.js |
| openSymCard | 36510 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36537 | 33 | — | 0490-tools-2.js |
| openCard | 36571 | 35 | — | 0490-tools-2.js |
| autoArgs | 36607 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36608 | 27 | — | 0490-tools-2.js |
| keyWhere | 36639 | 8 | — | 0490-tools-2.js |
| howShown | 36647 | 1 | — | 0490-tools-2.js |
| howGo | 36648 | 1 | — | 0490-tools-2.js |
| howRow | 36649 | 9 | — | 0490-tools-2.js |
| cardForLine | 36659 | 24 | — | 0490-tools-2.js |
| cardKeys | 36684 | 1 | — | 0490-tools-2.js |
| cardHow | 36689 | 7 | — | 0490-tools-2.js |
| lsE | 36697 | 1 | — | 0490-tools-2.js |
| lsS | 36698 | 1 | — | 0490-tools-2.js |
| ownText | 36700 | 1 | — | 0490-tools-2.js |
| lessonFill | 36711 | 10 | — | 0490-tools-2.js |
| prHow | 36723 | 1 | — | 0490-tools-2.js |
| unitSheet | 36726 | 10 | — | 0490-tools-2.js |
| newestLine | 36739 | 1 | — | 0490-tools-2.js |
| openToolId | 36740 | 1 | — | 0490-tools-2.js |
| open3dTry | 36742 | 7 | — | 0490-tools-2.js |
| needLine | 36749 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36750 | 36 | — | 0490-tools-2.js |
| openAppCard | 36786 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36805 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36810 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36818 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36830 | 8 | — | 0500-lists.js |
| openLists | 36838 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36862 | 2 | — | 0510-result-actions.js |
| copyActs | 36864 | 1 | — | 0510-result-actions.js |
| valueSheet | 36865 | 6 | — | 0510-result-actions.js |
| resultSheet | 36879 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36892 | 7 | — | 0510-result-actions.js |
| keepResult | 36907 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36917 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37093 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37301 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37343 | 1 | — | 0520-settings.js |
| updateChips | 37344 | 12 | — | 0520-settings.js |
| fitBar | 37364 | 6 | — | 0520-settings.js |
| fitEntry | 37389 | 28 | — | 0520-settings.js |
| fieldInSight | 37419 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37429 | 10 | — | 0520-settings.js |
| precisionOther | 37440 | 6 | — | 0520-settings.js |
| cycle | 37446 | 7 | — | 0520-settings.js |
| quickNow | 37457 | 1 | — | 0520-settings.js |
| quickSheet | 37458 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37480 | 6 | — | 0520-settings.js |
| saveSettings | 37491 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37509 | 5 | — | 0530-about.js |
| shareApp | 37515 | 6 | — | 0530-about.js |
| sendFeedback | 37523 | 9 | — | 0530-about.js |
| openAbout | 37532 | 53 | — | 0530-about.js |
| loadLicenses | 37586 | 10 | — | 0530-about.js |
| openLicenses | 37596 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37625 | 1 | — | 0540-pro.js |
| proPrompt | 37631 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37668 | 5 | — | 0540-pro.js |
| openTerms | 37676 | 1 | — | 0540-pro.js |
| cautionLine | 37682 | 4 | — | 0540-pro.js |
| joinSentences | 37687 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37692 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37704 | 1 | — | 0540-pro.js |
| PRO_LINE | 37706 | 24 | — | 0540-pro.js |
| PRO_INFO | 37731 | 32 | — | 0540-pro.js |
| proFeatures | 37767 | 7 | — | 0540-pro.js |
| proIco | 37797 | 6 | — | 0540-pro.js |
| freeFeatures | 37804 | 6 | — | 0540-pro.js |
| openPro | 37810 | 7 | — | 0540-pro.js |
| proStrip | 37821 | 18 | — | 0540-pro.js |
| fillPro | 37839 | 78 | — | 0540-pro.js |
| buyPro | 37917 | 4 | — | 0540-pro.js |
| restorePro | 37921 | 5 | — | 0540-pro.js |
| proChanged | 37927 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37943 | 30 | — | 0550-export.js |
| plainNumber | 37978 | 4 | — | 0550-export.js |
| clearHistImport | 37990 | 4 | histImport | 0550-export.js |
| importHistory | 37994 | 6 | histImport | 0550-export.js |
| csvContext | 38015 | 6 | — | 0550-export.js |
| readContext | 38021 | 13 | — | 0550-export.js |
| mapSnapshot | 38034 | 1 | — | 0550-export.js |
| fitFormOk | 38039 | 1 | — | 0550-export.js |
| histArith | 38040 | 1 | — | 0550-export.js |
| histValueOk | 38041 | 1 | — | 0550-export.js |
| saysExact | 38044 | 1 | — | 0550-export.js |
| keptValueOk | 38045 | 1 | — | 0550-export.js |
| histDec | 38053 | 1 | — | 0550-export.js |
| histKindCell | 38061 | 1 | — | 0550-export.js |
| histValueCell | 38069 | 1 | — | 0550-export.js |
| histSolFits | 38072 | 9 | — | 0550-export.js |
| histValueFits | 38084 | 21 | — | 0550-export.js |
| histToolFromFile | 38109 | 15 | — | 0550-export.js |
| exprForm | 38128 | 1 | — | 0550-export.js |
| histKeyExpr | 38129 | 1 | — | 0550-export.js |
| histFromComma | 38131 | 7 | — | 0550-export.js |
| histFromFile | 38142 | 6 | — | 0550-export.js |
| histExprFromFile | 38151 | 4 | — | 0550-export.js |
| histMinute | 38157 | 1 | — | 0550-export.js |
| histFileSame | 38170 | 23 | — | 0550-export.js |
| histAnswerKey | 38196 | 6 | — | 0550-export.js |
| histSameLine | 38205 | 2 | — | 0550-export.js |
| renumberRead | 38211 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38226 | 6 | — | 0550-export.js |
| parseHistoryFile | 38233 | 98 | — | 0550-export.js |
| histCsvKey | 38356 | 1 | — | 0550-export.js |
| readHistoryFile | 38365 | 85 | histPinned | 0550-export.js |
| historyFileText | 38454 | 1 | — | 0550-export.js |
| exportHistory | 38457 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38481 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38486 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38494 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38504 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38510 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38519 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38537 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38567 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38590 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38602 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38613 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38651 | 7 | — | 0570-back-pause.js |
| resetKeys | 38662 | 5 | — | 0570-back-pause.js |
| resetSheet | 38667 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38692 | 12 | — | 0570-back-pause.js |
| undoReady | 38706 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38710 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38712 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38715 | 7 | — | 0570-back-pause.js |
| resetAll | 38722 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38752 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38761 | 23 | — | 0570-back-pause.js |
| defsOf | 38784 | 1 | — | 0570-back-pause.js |
| namesGone | 38786 | 10 | — | 0570-back-pause.js |
| putBackLater | 38799 | 7 | — | 0570-back-pause.js |
| lostSheet | 38808 | 10 | — | 0570-back-pause.js |
| resetUndo | 38818 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38879 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38888 | 4 | — | 0570-back-pause.js |
| plainObj | 38892 | 1 | — | 0570-back-pause.js |
| keptInner | 38894 | 1 | — | 0570-back-pause.js |
| nameOk | 38896 | 1 | — | 0570-back-pause.js |
| textOk | 38897 | 1 | — | 0570-back-pause.js |
| defVarOk | 38898 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38899 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38902 | 2 | — | 0570-back-pause.js |
| backupValue | 38905 | 57 | — | 0570-back-pause.js |
| backupCheck | 38965 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39014 | 4 | — | 0570-back-pause.js |
| utf8Size | 39039 | 10 | — | 0570-back-pause.js |
| megabytes | 39049 | 1 | — | 0570-back-pause.js |
| groupedInt | 39050 | 1 | — | 0570-back-pause.js |
| backupOver | 39052 | 35 | — | 0570-back-pause.js |
| backupData | 39088 | 24 | — | 0570-back-pause.js |
| backupExport | 39112 | 31 | — | 0570-back-pause.js |
| backupSaved | 39144 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39158 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39176 | 13 | — | 0570-back-pause.js |
| backupArrived | 39190 | 7 | — | 0570-back-pause.js |
| backupSheet | 39198 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39228 | 1 | — | 0570-back-pause.js |
| defineEach | 39230 | 13 | — | 0570-back-pause.js |
| backupApply | 39243 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39294 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39295 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39328 | 3 | — | 0580-boot.js |
| activeSkin | 39331 | 1 | — | 0580-boot.js |
| skinFace | 39333 | 6 | — | 0580-boot.js |
| openSettingAt | 39340 | 8 | — | 0580-boot.js |
| openThemes | 39349 | 5 | — | 0580-boot.js |
| closeSkinTip | 39359 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39360 | 21 | skinTip | 0580-boot.js |
| tellBars | 39384 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39394 | 7 | — | 0580-boot.js |
| addKeyHint | 39402 | 4 | — | 0580-boot.js |
| syncKeyHints | 39406 | 6 | — | 0580-boot.js |
| fitKeyHints | 39414 | 13 | — | 0580-boot.js |
| applyTheme | 39428 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39459 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39484 | 19 | — | 0580-boot.js |
| chooseLanguage | 39506 | 5 | — | 0580-boot.js |
| langAutoLabel | 39512 | 5 | — | 0580-boot.js |
| langAutoNote | 39517 | 1 | — | 0580-boot.js |
| setLanguage | 39518 | 27 | — | 0580-boot.js |
| laterScript | 39574 | 23 | — | 0580-boot.js |
| holdTaps | 39599 | 18 | — | 0580-boot.js |
| readKatex | 39618 | 19 | — | 0580-boot.js |
| wordsMoved | 39641 | 7 | — | 0580-boot.js |
| afterStart | 39648 | 1 | — | 0580-boot.js |
| boot | 39649 | 35 | — | 0580-boot.js |
| startEngine | 39686 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39688 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39735 | 7 | — | 0580-boot.js |
