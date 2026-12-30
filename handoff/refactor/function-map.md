# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,864、ページの関数の一番上の関数 1,834、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25054 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33374 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32369 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26489 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5948 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34299 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24798 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27944 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30131 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15096 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37172 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18506 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27159 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23883 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9932 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21189 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35457 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22876 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21961 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18729 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12467 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23675 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31962 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28385 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19293 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35148 | 146 | tools | 0480-tools-1.js |
| revShells | 17985 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18249 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5246 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15800 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12637 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2885 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11672 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2446 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28566 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9067 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28692 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32241 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 61 | 2 | keepLine, releaseKept |
| histSel | 1936 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13827 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39388 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5870 | 4 | 2 | commit, commitWork |
| stopping | 5870 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39453 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3694 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5870 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13148 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13827 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38071 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38693 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3694 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2446 | 6 | 1 | applyDualKeys |
| rpnKeys | 2405 | 5 | 1 | buildKeypad |
| digitsSeen | 29540 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37583 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2560 | 2 | 1 | progBand |
| rpnEl | 2760 | 2 | 1 | rpnPaint |
| previewTimer | 3694 | 2 | 1 | exprChanged |
| busyTimer | 5870 | 2 | 1 | commitWork |
| flashTimer | 6241 | 2 | 1 | flashRecorded |
| iRad | 16215 | 2 | 1 | computeCurveSolid |
| engineError | 37583 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1962 | 1 | 1 | insertResult |
| liveRes | 1963 | 1 | 1 | showPreview |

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
| stickEnd | 1988 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1994 | 1 | — | 0080-elements-1.js |
| histUser | 1995 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1996 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2022 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2063 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2069 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2090 | 1 | — | 0080-elements-1.js |
| pinchApply | 2093 | 9 | — | 0080-elements-1.js |
| freezeLong | 2106 | 9 | — | 0080-elements-1.js |
| thawLong | 2115 | 1 | — | 0080-elements-1.js |
| bindPinch | 2116 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2226 | 1 | — | 0080-elements-1.js |
| makeKey | 2265 | 47 | — | 0080-elements-1.js |
| bindPress | 2315 | 25 | — | 0080-elements-1.js |
| openVarPop | 2343 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2355 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2361 | 1 | — | 0080-elements-1.js |
| symPage | 2365 | 23 | — | 0080-elements-1.js |
| symFields | 2389 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2406 | 36 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2448 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2471 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2472 | 12 | — | 0080-elements-1.js |
| setPage | 2484 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2497 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2510 | 9 | — | 0080-elements-1.js |
| progOn | 2530 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2531 | 4 | — | 0080-elements-1.js |
| progType | 2536 | 7 | — | 0080-elements-1.js |
| progInt | 2544 | 5 | — | 0080-elements-1.js |
| progParts | 2549 | 11 | — | 0080-elements-1.js |
| progBand | 2561 | 10 | progEl | 0080-elements-1.js |
| progSave | 2571 | 1 | — | 0080-elements-1.js |
| rpnClean | 2587 | 10 | — | 0080-elements-1.js |
| rpnItem | 2598 | 8 | — | 0080-elements-1.js |
| rpnLine | 2607 | 1 | — | 0080-elements-1.js |
| rpnFill | 2609 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2616 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2623 | 1 | — | 0080-elements-1.js |
| rpnSave | 2625 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2626 | 1 | — | 0080-elements-1.js |
| rpnKey | 2630 | 7 | — | 0080-elements-1.js |
| rpnArg | 2640 | 14 | — | 0080-elements-1.js |
| rpnWork | 2657 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2667 | 1 | — | 0080-elements-1.js |
| rpnTake | 2668 | 16 | — | 0080-elements-1.js |
| rpnOp | 2684 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2709 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2720 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2731 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2737 | 7 | — | 0080-elements-1.js |
| rpnShown | 2748 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2761 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2790 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2793 | 6 | — | 0080-elements-1.js |
| progRefresh | 2800 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2805 | 37 | — | 0080-elements-1.js |
| stepArrow | 2845 | 1 | — | 0080-elements-1.js |
| setExpr | 2877 | 5 | — | 0080-elements-1.js |
| nfOpts | 2886 | 1 | — | 0080-elements-1.js |
| tgt | 2890 | 1 | — | 0080-elements-1.js |
| boxed | 2890 | 1 | — | 0080-elements-1.js |
| targetChanged | 2893 | 1 | — | 0080-elements-1.js |
| boxSelected | 2895 | 1 | — | 0080-elements-1.js |
| stepOver | 2897 | 1 | — | 0080-elements-1.js |
| insert | 2898 | 41 | — | 0080-elements-1.js |
| naturalKey | 2944 | 17 | — | 0080-elements-1.js |
| naturalMove | 2963 | 11 | — | 0080-elements-1.js |
| mlOn | 2982 | 1 | — | 0080-elements-1.js |
| mlSetup | 2992 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3023 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3025 | 1 | — | 0080-elements-1.js |
| mlFromField | 3029 | 22 | — | 0080-elements-1.js |
| mlPlain | 3051 | 5 | — | 0080-elements-1.js |
| mlChanged | 3058 | 9 | — | 0080-elements-1.js |
| mlText | 3067 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3068 | 2 | — | 0080-elements-1.js |
| mlWords | 3071 | 5 | — | 0080-elements-1.js |
| mlInsert | 3077 | 15 | — | 0080-elements-1.js |
| mlAction | 3093 | 8 | — | 0080-elements-1.js |
| action | 3101 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3192 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3306 | 14 | — | 0080-elements-1.js |
| autosize | 3320 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3342 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3349 | 15 | — | 0080-elements-1.js |
| revealX | 3364 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3387 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3426 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3427 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3463 | 1 | — | 0086-key-modes.js |
| kmParen | 3465 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3471 | 5 | — | 0086-key-modes.js |
| kmBuild | 3476 | 12 | — | 0086-key-modes.js |
| firstModes | 3497 | 5 | — | 0086-key-modes.js |
| kmTitle | 3510 | 1 | — | 0086-key-modes.js |
| kmChoose | 3511 | 5 | — | 0086-key-modes.js |
| kmSet | 3516 | 5 | — | 0086-key-modes.js |
| kmSync | 3522 | 24 | — | 0086-key-modes.js |
| kmLeave | 3547 | 1 | — | 0086-key-modes.js |
| focusExpr | 3548 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3562 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3582 | 9 | — | 0090-elements-2.js |
| givenRead | 3598 | 61 | — | 0090-elements-2.js |
| stopped | 3660 | 1 | — | 0090-elements-2.js |
| partOnly | 3662 | 14 | — | 0090-elements-2.js |
| leftOver | 3677 | 4 | — | 0090-elements-2.js |
| normalizeField | 3684 | 7 | — | 0090-elements-2.js |
| draftNow | 3696 | 1 | — | 0090-elements-2.js |
| syncTyping | 3737 | 1 | — | 0090-elements-2.js |
| widthsNow | 3742 | 1 | — | 0090-elements-2.js |
| exprChanged | 3745 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3769 | 1 | — | 0090-elements-2.js |
| asRead | 3770 | 1 | — | 0090-elements-2.js |
| lineGiven | 3774 | 1 | — | 0090-elements-2.js |
| treeProblem | 3791 | 30 | — | 0090-elements-2.js |
| isOpen | 3822 | 1 | — | 0090-elements-2.js |
| updateMathView | 3826 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3859 | 9 | — | 0090-elements-2.js |
| mathMarks | 3871 | 9 | — | 0090-elements-2.js |
| naturalSource | 3886 | 8 | — | 0090-elements-2.js |
| revealAt | 3894 | 10 | — | 0090-elements-2.js |
| revealIn | 3905 | 5 | — | 0090-elements-2.js |
| inputNotes | 3956 | 72 | — | 0090-elements-2.js |
| withNotes | 4030 | 10 | — | 0090-elements-2.js |
| previewFor | 4042 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4067 | 9 | — | 0090-elements-2.js |
| previewRefs | 4079 | 9 | — | 0090-elements-2.js |
| stopPreview | 4090 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4091 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4130 | 17 | — | 0090-elements-2.js |
| resultOf | 4149 | 1 | — | 0090-elements-2.js |
| shownText | 4150 | 6 | — | 0090-elements-2.js |
| displayResult | 4156 | 7 | — | 0090-elements-2.js |
| typedAgain | 4167 | 5 | — | 0090-elements-2.js |
| copyResultText | 4172 | 5 | — | 0090-elements-2.js |
| latexOf | 4180 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4214 | 20 | — | 0090-elements-2.js |
| ungroupText | 4236 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4242 | 4 | — | 0090-elements-2.js |
| resultText | 4246 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4257 | 40 | — | 0090-elements-2.js |
| supText | 4310 | 1 | — | 0090-elements-2.js |
| topApprox | 4312 | 13 | — | 0090-elements-2.js |
| answerWords | 4328 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4336 | 1 | — | 0090-elements-2.js |
| solved | 4337 | 1 | — | 0090-elements-2.js |
| resultLines | 4346 | 7 | — | 0090-elements-2.js |
| hasUnits | 4354 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4362 | 7 | — | 0090-elements-2.js |
| numberNodes | 4372 | 41 | — | 0090-elements-2.js |
| plainInto | 4414 | 14 | — | 0090-elements-2.js |
| groupText | 4434 | 14 | — | 0090-elements-2.js |
| mathWords | 4452 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4516 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4547 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4584 | 13 | — | 0090-elements-2.js |
| showResult | 4598 | 9 | — | 0090-elements-2.js |
| nearFit | 4607 | 12 | — | 0090-elements-2.js |
| showOnly | 4619 | 20 | — | 0090-elements-2.js |
| showReply | 4639 | 1 | — | 0090-elements-2.js |
| fitLines | 4642 | 37 | — | 0090-elements-2.js |
| isMathWord | 4682 | 1 | — | 0090-elements-2.js |
| mathResult | 4685 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4900 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4901 | 6 | — | 0090-elements-2.js |
| argName | 4987 | 8 | — | 0090-elements-2.js |
| argNames | 4995 | 1 | — | 0090-elements-2.js |
| kindText | 4996 | 7 | — | 0090-elements-2.js |
| lineMessage | 5006 | 1 | — | 0090-elements-2.js |
| localMessage | 5007 | 1 | — | 0090-elements-2.js |
| engineMessage | 5008 | 16 | — | 0090-elements-2.js |
| sayable | 5032 | 1 | — | 0090-elements-2.js |
| POLE | 5033 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5034 | 1 | — | 0090-elements-2.js |
| typedCall | 5036 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5040 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5051 | 1 | — | 0100-giac-1.js |
| casKind | 5055 | 4 | — | 0100-giac-1.js |
| lateReply | 5059 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5061 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5074 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5075 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5085 | 7 | — | 0100-giac-1.js |
| casHint | 5093 | 13 | — | 0100-giac-1.js |
| casLoad | 5109 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5113 | 9 | — | 0100-giac-1.js |
| casFailText | 5124 | 1 | — | 0100-giac-1.js |
| casPlain | 5131 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5132 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5137 | 6 | — | 0100-giac-1.js |
| casChecks | 5146 | 1 | — | 0100-giac-1.js |
| casSame | 5147 | 1 | — | 0100-giac-1.js |
| casClose | 5147 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5148 | 1 | — | 0100-giac-1.js |
| casCheck | 5148 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5155 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5185 | 21 | — | 0100-giac-1.js |
| casAngled | 5211 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5217 | 16 | — | 0100-giac-1.js |
| casSigned | 5236 | 9 | — | 0100-giac-1.js |
| casTry | 5246 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5394 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5417 | 65 | — | 0100-giac-1.js |
| whyNone | 5483 | 6 | — | 0100-giac-1.js |
| topArgs | 5490 | 10 | — | 0100-giac-1.js |
| orderNote | 5502 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5505 | 1 | — | 0100-giac-1.js |
| engineForm | 5506 | 1 | — | 0100-giac-1.js |
| exactAgain | 5517 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5528 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5566 | 15 | — | 0100-giac-1.js |
| quantityName | 5581 | 1 | — | 0100-giac-1.js |
| dimText | 5583 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5595 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5605 | 11 | — | 0100-giac-1.js |
| targetOf | 5617 | 19 | — | 0100-giac-1.js |
| dimSum | 5637 | 1 | — | 0100-giac-1.js |
| powersOf | 5638 | 1 | — | 0100-giac-1.js |
| sourceOf | 5640 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5659 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5660 | 1 | — | 0100-giac-1.js |
| otherKind | 5661 | 1 | — | 0100-giac-1.js |
| nearKind | 5664 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5722 | 25 | — | 0100-giac-1.js |
| showPreview | 5755 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5765 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5766 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5767 | 39 | — | 0100-giac-1.js |
| inchHint | 5809 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5823 | 1 | — | 0100-giac-1.js |
| symbolNote | 5826 | 21 | — | 0100-giac-1.js |
| inNote | 5848 | 4 | — | 0100-giac-1.js |
| inchNote | 5852 | 10 | — | 0100-giac-1.js |
| cutMessage | 5863 | 6 | — | 0100-giac-1.js |
| STARTING | 5870 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5885 | 1 | — | 0100-giac-1.js |
| fieldStep | 5886 | 1 | — | 0100-giac-1.js |
| later | 5887 | 1 | — | 0100-giac-1.js |
| waits | 5888 | 1 | — | 0100-giac-1.js |
| commit | 5909 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5928 | 5 | — | 0100-giac-1.js |
| unanswered | 5935 | 7 | — | 0100-giac-1.js |
| exactCame | 5945 | 3 | — | 0100-giac-1.js |
| commitWork | 5948 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6233 | 1 | — | 0100-giac-1.js |
| keptStale | 6234 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6238 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6242 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6253 | 11 | — | 0100-giac-1.js |
| keepLine | 6264 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6305 | 20 | — | 0100-giac-1.js |
| releaseKept | 6327 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6360 | 1 | — | 0100-giac-1.js |
| keptCut | 6367 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6418 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6443 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6476 | 16 | — | 0100-giac-1.js |
| definitionKept | 6494 | 23 | — | 0100-giac-1.js |
| definitionMade | 6517 | 11 | — | 0100-giac-1.js |
| setInput | 6528 | 13 | — | 0100-giac-1.js |
| hasAns | 6547 | 1 | — | 0110-giac-2.js |
| ansResolved | 6548 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6569 | 7 | — | 0110-giac-2.js |
| announce | 6601 | 7 | — | 0110-giac-2.js |
| formBoxes | 6634 | 1 | — | 0110-giac-2.js |
| cfRow | 6636 | 1 | — | 0110-giac-2.js |
| cfCol | 6637 | 1 | — | 0110-giac-2.js |
| cfOp | 6638 | 1 | — | 0110-giac-2.js |
| cfBig | 6639 | 1 | — | 0110-giac-2.js |
| cfT | 6640 | 1 | — | 0110-giac-2.js |
| cfLbl | 6641 | 1 | — | 0110-giac-2.js |
| textWidth | 6741 | 1 | — | 0110-giac-2.js |
| cfTeX | 6743 | 1 | — | 0110-giac-2.js |
| renderTeX | 6744 | 4 | — | 0110-giac-2.js |
| scanBox | 6752 | 11 | — | 0110-giac-2.js |
| boxText | 6764 | 5 | — | 0110-giac-2.js |
| asUnknown | 6772 | 5 | — | 0110-giac-2.js |
| formUnknown | 6780 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6782 | 9 | — | 0110-giac-2.js |
| formVar | 6792 | 5 | — | 0110-giac-2.js |
| formValue | 6797 | 10 | — | 0110-giac-2.js |
| eqNames | 6808 | 4 | — | 0110-giac-2.js |
| countEq | 6812 | 1 | — | 0110-giac-2.js |
| formProblems | 6814 | 36 | — | 0110-giac-2.js |
| formMissing | 6851 | 9 | — | 0110-giac-2.js |
| openForm | 6861 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6984 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7046 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7070 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7120 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7124 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7159 | 7 | — | 0110-giac-2.js |
| showCellPos | 7166 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7171 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7200 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7210 | 1 | — | 0110-giac-2.js |
| buildEquations | 7211 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7245 | 2 | — | 0110-giac-2.js |
| removeEquation | 7247 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7258 | 6 | — | 0110-giac-2.js |
| eqSide | 7265 | 5 | — | 0110-giac-2.js |
| solveExpr | 7270 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7284 | 4 | — | 0110-giac-2.js |
| closeForm | 7288 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7300 | 4 | — | 0110-giac-2.js |
| focusBox | 7307 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7316 | 11 | — | 0110-giac-2.js |
| formEnter | 7330 | 17 | — | 0110-giac-2.js |
| formChanged | 7347 | 68 | — | 0110-giac-2.js |
| revealResult | 7419 | 14 | — | 0110-giac-2.js |
| formInsert | 7434 | 16 | — | 0110-giac-2.js |
| formCalculate | 7450 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7483 | 8 | — | 0110-giac-2.js |
| formRestore | 7491 | 8 | — | 0110-giac-2.js |
| formRemember | 7500 | 19 | — | 0110-giac-2.js |
| keepDraft | 7522 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7527 | 5 | — | 0110-giac-2.js |
| formStep | 7533 | 14 | — | 0110-giac-2.js |
| formClear | 7547 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7558 | 23 | — | 0110-giac-2.js |
| matrixCells | 7582 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7592 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7605 | 8 | — | 0110-giac-2.js |
| tableIn | 7622 | 18 | — | 0110-giac-2.js |
| splitRow | 7640 | 1 | — | 0110-giac-2.js |
| pasteValue | 7656 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7664 | 10 | — | 0110-giac-2.js |
| pastedValues | 7675 | 7 | — | 0110-giac-2.js |
| pastedCells | 7683 | 8 | — | 0110-giac-2.js |
| pasteText | 7693 | 6 | — | 0110-giac-2.js |
| clipApi | 7702 | 1 | — | 0110-giac-2.js |
| clipShow | 7705 | 4 | — | 0110-giac-2.js |
| clipLook | 7709 | 8 | — | 0110-giac-2.js |
| clipPaste | 7717 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7730 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7799 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7808 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7837 | 27 | — | 0110-giac-2.js |
| parseBlock | 7865 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7879 | 21 | — | 0110-giac-2.js |
| formPaste | 7900 | 28 | — | 0110-giac-2.js |
| splitTop | 7930 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7941 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7984 | 9 | — | 0110-giac-2.js |
| hasX | 7999 | 1 | — | 0110-giac-2.js |
| r6 | 8000 | 1 | — | 0110-giac-2.js |
| eqVars | 8001 | 4 | — | 0110-giac-2.js |
| formGraphable | 8005 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8025 | 12 | — | 0110-giac-2.js |
| around | 8037 | 1 | — | 0110-giac-2.js |
| pairText | 8039 | 1 | — | 0110-giac-2.js |
| formGraph | 8040 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8124 | 11 | — | 0120-giac-3.js |
| plotSystem | 8136 | 15 | — | 0120-giac-3.js |
| matrixRows | 8162 | 15 | — | 0120-giac-3.js |
| graphRoute | 8177 | 39 | — | 0120-giac-3.js |
| graphOf | 8216 | 23 | — | 0120-giac-3.js |
| graphLabel | 8240 | 2 | — | 0120-giac-3.js |
| plottable | 8247 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8259 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8274 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8280 | 1 | — | 0120-giac-3.js |
| beforeClose | 8282 | 4 | — | 0120-giac-3.js |
| selectBox | 8288 | 17 | — | 0120-giac-3.js |
| firstPart | 8307 | 1 | — | 0120-giac-3.js |
| referenceParts | 8321 | 1 | — | 0120-giac-3.js |
| referenceText | 8322 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8323 | 1 | — | 0120-giac-3.js |
| lineRefs | 8325 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8326 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8353 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8375 | 1 | — | 0120-giac-3.js |
| asValue | 8378 | 1 | — | 0120-giac-3.js |
| refsPut | 8380 | 23 | — | 0120-giac-3.js |
| putAns | 8409 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8420 | 1 | — | 0120-giac-3.js |
| isOwnName | 8431 | 1 | — | 0120-giac-3.js |
| ansApart | 8432 | 1 | — | 0120-giac-3.js |
| ansFixed | 8433 | 12 | — | 0120-giac-3.js |
| ansNot | 8445 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8459 | 1 | — | 0120-giac-3.js |
| hasConstant | 8492 | 4 | — | 0120-giac-3.js |
| rowValue | 8497 | 9 | — | 0120-giac-3.js |
| wrapValue | 8511 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8514 | 7 | — | 0120-giac-3.js |
| roundHowText | 8522 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8528 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8534 | 1 | — | 0120-giac-3.js |
| sureZeros | 8539 | 6 | — | 0120-giac-3.js |
| endsOf | 8546 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8550 | 1 | — | 0120-giac-3.js |
| farFrom | 8552 | 8 | — | 0120-giac-3.js |
| halfUlp | 8561 | 1 | — | 0120-giac-3.js |
| keptValue | 8569 | 11 | — | 0120-giac-3.js |
| applyUnc | 8582 | 1 | — | 0120-giac-3.js |
| settlePM | 8587 | 1 | — | 0120-giac-3.js |
| settleUnc | 8592 | 24 | — | 0120-giac-3.js |
| pmRight | 8633 | 1 | — | 0120-giac-3.js |
| lossKind | 8634 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8649 | 1 | — | 0120-giac-3.js |
| lossFound | 8653 | 18 | — | 0120-giac-3.js |
| settleLoss | 8673 | 35 | — | 0120-giac-3.js |
| lossPreview | 8710 | 6 | — | 0120-giac-3.js |
| decParts | 8718 | 1 | — | 0120-giac-3.js |
| sigDigits | 8720 | 1 | — | 0120-giac-3.js |
| roundSig | 8722 | 1 | — | 0120-giac-3.js |
| decAgree | 8724 | 1 | — | 0120-giac-3.js |
| curPrecision | 8726 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8730 | 1 | — | 0120-giac-3.js |
| ansBack | 8746 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8763 | 1 | — | 0120-giac-3.js |
| bigGet | 8769 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8772 | 1 | — | 0120-giac-3.js |
| bigTried | 8773 | 1 | — | 0120-giac-3.js |
| hpGet | 8774 | 1 | — | 0120-giac-3.js |
| selUnc | 8778 | 5 | — | 0120-giac-3.js |
| lineUsable | 8784 | 1 | — | 0120-giac-3.js |
| refApprox | 8786 | 7 | — | 0120-giac-3.js |
| refineRefs | 8797 | 36 | — | 0120-giac-3.js |
| askExact | 8843 | 8 | — | 0120-giac-3.js |
| askValue | 8851 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8867 | 23 | — | 0120-giac-3.js |
| knowSure | 8892 | 26 | — | 0120-giac-3.js |
| sureRefs | 8919 | 6 | — | 0120-giac-3.js |
| lineAgain | 8930 | 1 | — | 0120-giac-3.js |
| ungrouped | 8931 | 1 | — | 0120-giac-3.js |
| bigExact | 8932 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8973 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8985 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8991 | 4 | — | 0120-giac-3.js |
| insertResult | 8996 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9034 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9043 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9045 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9051 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9052 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9060 | 1 | — | 0120-giac-3.js |
| renderHistory | 9068 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9107 | 6 | — | 0120-giac-3.js |
| drawOlder | 9113 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9130 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9134 | 12 | — | 0120-giac-3.js |
| historyItem | 9147 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9211 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9237 | 16 | — | 0120-giac-3.js |
| oneItems | 9260 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9261 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9262 | 11 | — | 0120-giac-3.js |
| oneLines | 9273 | 14 | — | 0120-giac-3.js |
| edgeFade | 9289 | 6 | — | 0120-giac-3.js |
| fadeSel | 9299 | 1 | — | 0120-giac-3.js |
| fadesIn | 9300 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9313 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9326 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9360 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9382 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9383 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9391 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9426 | 1 | — | 0120-giac-3.js |
| historyMenu | 9427 | 93 | — | 0120-giac-3.js |
| functionOfX | 9522 | 8 | — | 0120-giac-3.js |
| outerParens | 9531 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9546 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9605 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9615 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9627 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9642 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9647 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9660 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9662 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9675 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9678 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9699 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9705 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9706 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9713 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9743 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9744 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9748 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9766 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9884 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9932 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10121 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10183 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10218 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10239 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11353 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11367 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11370 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11376 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11377 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11394 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11398 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11399 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11411 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11421 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11483 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11523 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11656 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11693 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11700 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11701 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11713 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11714 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11715 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11716 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11722 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11751 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11763 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11770 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11786 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11840 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11881 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11890 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11899 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11908 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11918 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11934 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11942 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11948 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11964 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11968 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11980 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11981 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11983 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11986 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11992 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12008 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12009 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12011 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12018 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12039 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12050 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12061 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12084 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12094 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12104 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12111 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12119 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12120 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12169 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12173 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12185 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12239 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12251 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12269 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12270 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12271 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12271 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12271 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12275 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12286 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12287 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12293 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12310 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12317 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12328 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12336 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12364 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12366 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12380 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12395 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12428 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12442 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12449 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12450 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12462 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12467 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12629 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12639 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12657 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12666 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12687 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12693 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12714 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12720 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12730 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12745 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12778 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12783 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12822 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12850 | 4 | — | 0150-a-line-of-the.js |
| layers | 12854 | 17 | — | 0150-a-line-of-the.js |
| panel | 12873 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12918 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12993 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13024 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13041 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13092 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13122 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13149 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13154 | 14 | — | 0160-examples.js |
| runStarter | 13168 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13178 | 1 | — | 0160-examples.js |
| useExample | 13320 | 4 | — | 0160-examples.js |
| openExamples | 13324 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13360 | 8 | — | 0170-catalogs.js |
| readCatalog | 13375 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13441 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13449 | 7 | — | 0170-catalogs.js |
| catName | 13497 | 1 | — | 0170-catalogs.js |
| openCatalog | 13667 | 67 | — | 0170-catalogs.js |
| localName | 13739 | 8 | — | 0170-catalogs.js |
| catalogRow | 13747 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13787 | 6 | — | 0170-catalogs.js |
| argSep | 13795 | 1 | — | 0170-catalogs.js |
| syntaxText | 13796 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13807 | 4 | — | 0170-catalogs.js |
| useItem | 13811 | 5 | — | 0170-catalogs.js |
| unitText | 13854 | 5 | — | 0170-catalogs.js |
| loadSugData | 13859 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13866 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13894 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13910 | 15 | — | 0170-catalogs.js |
| unitsIn | 13927 | 14 | — | 0170-catalogs.js |
| unitNote | 13941 | 1 | — | 0170-catalogs.js |
| conversionChips | 13981 | 13 | — | 0170-catalogs.js |
| nameChips | 13996 | 40 | — | 0170-catalogs.js |
| ownChips | 14037 | 7 | — | 0170-catalogs.js |
| unitCategory | 14045 | 4 | — | 0170-catalogs.js |
| showSuggest | 14049 | 11 | — | 0170-catalogs.js |
| applySuggest | 14061 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14087 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14129 | 62 | — | 0170-catalogs.js |
| argContext | 14197 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14215 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14252 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14286 | 1 | — | 0180-plot.js |
| topParts | 14288 | 12 | — | 0180-plot.js |
| topEquals | 14301 | 9 | — | 0180-plot.js |
| polarText | 14311 | 1 | — | 0180-plot.js |
| lineItems | 14313 | 28 | — | 0180-plot.js |
| equal2dKey | 14345 | 1 | — | 0180-plot.js |
| equal2dFor | 14346 | 9 | — | 0180-plot.js |
| plotItems | 14355 | 7 | — | 0180-plot.js |
| itemDefines | 14365 | 1 | — | 0180-plot.js |
| boxKind | 14380 | 1 | — | 0180-plot.js |
| tRange | 14382 | 1 | — | 0180-plot.js |
| sampleCurve | 14384 | 28 | — | 0180-plot.js |
| marchCells | 14414 | 48 | — | 0180-plot.js |
| gridAxis | 14462 | 1 | — | 0180-plot.js |
| computeImplicit | 14464 | 50 | — | 0180-plot.js |
| implicitWindow | 14515 | 8 | — | 0180-plot.js |
| shownExpr | 14526 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14538 | 1 | — | 0190-sliders.js |
| fkLetters | 14541 | 4 | — | 0190-sliders.js |
| sliderLetters | 14545 | 10 | — | 0190-sliders.js |
| withSliders | 14556 | 4 | — | 0190-sliders.js |
| sliderOf | 14563 | 9 | — | 0190-sliders.js |
| sliderSet | 14572 | 5 | — | 0190-sliders.js |
| sliderValues | 14577 | 5 | — | 0190-sliders.js |
| sliderShown | 14582 | 1 | — | 0190-sliders.js |
| sliderBox | 14585 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14713 | 22 | — | 0190-sliders.js |
| sliderGif | 14737 | 39 | — | 0190-sliders.js |
| frameWithBand | 14777 | 12 | — | 0190-sliders.js |
| closedCurve | 14791 | 6 | — | 0190-sliders.js |
| selfCrossings | 14803 | 35 | — | 0190-sliders.js |
| crossesItself | 14838 | 40 | — | 0190-sliders.js |
| polarCover | 14887 | 42 | — | 0190-sliders.js |
| overlapShare | 14929 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14969 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15000 | 1 | — | 0190-sliders.js |
| curveValue | 15001 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15022 | 23 | — | 0190-sliders.js |
| computeCurves | 15045 | 12 | — | 0190-sliders.js |
| curvesBox | 15058 | 8 | — | 0190-sliders.js |
| drawCurves | 15066 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15086 | 10 | — | 0190-sliders.js |
| openPlot | 15096 | 213 | — | 0190-sliders.js |
| openPlotWith | 15317 | 30 | — | 0190-sliders.js |
| askEngine | 15352 | 4 | — | 0190-sliders.js |
| askNumber | 15361 | 4 | — | 0190-sliders.js |
| askText | 15367 | 1 | — | 0190-sliders.js |
| withoutC | 15371 | 8 | — | 0190-sliders.js |
| applyPending | 15380 | 45 | — | 0190-sliders.js |
| compute | 15425 | 98 | — | 0190-sliders.js |
| autoView | 15523 | 50 | — | 0190-sliders.js |
| ctlRoom | 15574 | 4 | — | 0190-sliders.js |
| withoutRoom | 15579 | 5 | — | 0190-sliders.js |
| gifRoom | 15585 | 5 | — | 0190-sliders.js |
| niceStep | 15590 | 6 | — | 0190-sliders.js |
| fmt | 15597 | 7 | — | 0190-sliders.js |
| gridValues | 15606 | 8 | — | 0190-sliders.js |
| viewOk | 15615 | 4 | — | 0190-sliders.js |
| draw | 15619 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15730 | 27 | — | 0190-sliders.js |
| shortValue | 15759 | 10 | — | 0190-sliders.js |
| zoom | 15769 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15800 | 134 | — | 0190-sliders.js |
| showPoint | 15934 | 22 | — | 0190-sliders.js |
| setItems | 15957 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15989 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16037 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16038 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16043 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16062 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16066 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16067 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16082 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16111 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16125 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16150 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16213 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16218 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16219 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16221 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16225 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16237 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16251 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16257 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16266 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16292 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16310 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16334 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16346 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16355 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16358 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16360 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16368 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16388 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16411 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16419 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16421 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16435 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16461 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16463 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16469 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16491 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16493 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16513 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16536 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16542 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16550 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16572 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16603 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16609 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16619 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16651 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16671 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16673 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16683 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16701 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16709 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16718 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16748 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16760 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16773 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16775 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16780 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16786 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16787 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16789 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16790 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16797 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16807 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16815 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16867 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16888 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16893 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16901 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16916 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16948 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17017 | 65 | — | 0230-area.js |
| syncAreaBox | 17083 | 8 | — | 0230-area.js |
| setAreaOpen | 17093 | 11 | — | 0230-area.js |
| revToggled | 17106 | 11 | — | 0230-area.js |
| revFailed | 17125 | 6 | — | 0230-area.js |
| revLit | 17131 | 1 | — | 0230-area.js |
| revTo3d | 17132 | 25 | — | 0230-area.js |
| revHint | 17159 | 13 | — | 0230-area.js |
| revReady | 17174 | 7 | — | 0230-area.js |
| buildShapes | 17185 | 27 | — | 0230-area.js |
| buildShapes2d | 17212 | 1 | — | 0230-area.js |
| drawShape2d | 17215 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17227 | 23 | — | 0230-area.js |
| areaG | 17250 | 1 | — | 0230-area.js |
| areaTyped | 17254 | 1 | — | 0230-area.js |
| areaPairChanged | 17255 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17327 | 16 | — | 0230-area.js |
| findCrossings | 17347 | 52 | — | 0230-area.js |
| crossingsOver | 17402 | 12 | — | 0230-area.js |
| short | 17415 | 1 | — | 0230-area.js |
| splitRoots | 17417 | 8 | — | 0230-area.js |
| computeArea | 17428 | 12 | — | 0230-area.js |
| areaNotDrawn | 17441 | 10 | — | 0230-area.js |
| areaKey | 17452 | 4 | — | 0230-area.js |
| showAreaMode | 17456 | 7 | — | 0230-area.js |
| setAreaMode | 17463 | 11 | — | 0230-area.js |
| revealArea | 17475 | 9 | — | 0230-area.js |
| computeAreaOnly | 17485 | 95 | — | 0230-area.js |
| seriesY | 17582 | 11 | — | 0230-area.js |
| drawArea | 17593 | 88 | — | 0230-area.js |
| fmtK | 17682 | 5 | — | 0230-area.js |
| revState | 17688 | 4 | — | 0230-area.js |
| revUndoable | 17692 | 12 | — | 0230-area.js |
| revRestore | 17704 | 7 | — | 0230-area.js |
| revOpen | 17712 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17731 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17732 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17734 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17739 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17751 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17754 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17767 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17782 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17831 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17838 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17845 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17856 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17879 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17900 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17914 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17924 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17928 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17983 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17985 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18131 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18158 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18249 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18395 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18427 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18440 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18456 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18457 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18459 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18471 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18484 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18491 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18495 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18506 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18712 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18729 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18895 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18913 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18916 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18940 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18960 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18967 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18992 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19005 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19071 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19184 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19219 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19232 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19262 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19284 | 1 | — | 0260-volume.js |
| shapeTo3d | 19286 | 7 | — | 0260-volume.js |
| buildVolume3d | 19293 | 146 | — | 0260-volume.js |
| volumeAuto | 19441 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19453 | 7 | — | 0260-volume.js |
| drawSphere | 19462 | 26 | — | 0260-volume.js |
| clearVolume | 19489 | 8 | — | 0260-volume.js |
| setVolumeShade | 19499 | 15 | — | 0260-volume.js |
| solidNow | 19522 | 7 | — | 0260-volume.js |
| showSolidValues | 19529 | 17 | — | 0260-volume.js |
| solidRefresh | 19547 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19552 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19559 | 30 | — | 0260-volume.js |
| volumeSetup | 19590 | 10 | — | 0260-volume.js |
| realRegion | 19610 | 10 | — | 0260-volume.js |
| findRealRegion | 19620 | 58 | — | 0260-volume.js |
| signChanges | 19679 | 9 | — | 0260-volume.js |
| polar | 19688 | 1 | — | 0260-volume.js |
| regionExpr | 19691 | 6 | — | 0260-volume.js |
| regionNumeric | 19699 | 10 | — | 0260-volume.js |
| regionDigits | 19710 | 1 | — | 0260-volume.js |
| regionExact | 19716 | 1 | — | 0260-volume.js |
| regionIntegral | 19719 | 8 | — | 0260-volume.js |
| aboutValue | 19728 | 1 | — | 0260-volume.js |
| computeVolume | 19731 | 32 | — | 0260-volume.js |
| encOffer | 19766 | 9 | — | 0260-volume.js |
| computeSurface | 19777 | 71 | — | 0260-volume.js |
| encD | 19871 | 1 | — | 0260-volume.js |
| encGrid | 19873 | 5 | — | 0260-volume.js |
| encParts | 19879 | 22 | — | 0260-volume.js |
| encEdge | 19903 | 14 | — | 0260-volume.js |
| nearSimples | 19918 | 12 | — | 0260-volume.js |
| nearSimple | 19930 | 1 | — | 0260-volume.js |
| shiftSq | 19932 | 1 | — | 0260-volume.js |
| encValues | 19934 | 1 | — | 0260-volume.js |
| encRound | 19936 | 39 | — | 0260-volume.js |
| encRect | 19977 | 33 | — | 0260-volume.js |
| encSum | 20012 | 28 | — | 0260-volume.js |
| encNumeric | 20042 | 6 | — | 0260-volume.js |
| encText | 20049 | 12 | — | 0260-volume.js |
| encExpr | 20063 | 13 | — | 0260-volume.js |
| encIntegral | 20078 | 20 | — | 0260-volume.js |
| encRegion | 20101 | 34 | — | 0260-volume.js |
| computeEnclosed | 20136 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20226 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20227 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20240 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20252 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20273 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20275 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20375 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20448 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20465 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20465 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20467 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20475 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20490 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20498 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20504 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20539 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20549 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20561 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20645 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20651 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20660 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20739 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20741 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20750 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20775 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20806 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20872 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20892 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20905 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20916 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20917 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20923 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20981 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20982 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20982 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20983 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20984 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20985 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20986 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21023 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21037 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21038 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21044 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21068 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21077 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21112 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21119 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21122 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21129 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21147 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21154 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21182 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21188 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21189 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21379 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21392 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21442 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21450 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21466 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21500 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21518 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21519 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21526 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21532 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21544 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21549 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21564 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21583 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21604 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21654 | 10 | — | 0290-3d-plot-1.js |
| labText | 21665 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21668 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21669 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21680 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21695 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21700 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21719 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21734 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21763 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21765 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21767 | 1 | — | 0290-3d-plot-1.js |
| digits | 21769 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21779 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21783 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21790 | 29 | — | 0290-3d-plot-1.js |
| digText | 21820 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21829 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21831 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21833 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21837 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21849 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21929 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21938 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21954 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21961 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22134 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22161 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22190 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22211 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22223 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22236 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22249 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22307 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22310 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22339 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22417 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22448 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22489 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22534 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22541 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22547 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22556 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22561 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22567 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22568 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22569 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22573 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22574 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22575 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22583 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22635 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22659 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22716 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22746 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22779 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22803 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22810 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22869 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22876 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23087 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23106 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23149 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23152 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23153 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23155 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23159 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23165 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23280 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23329 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23349 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23484 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23497 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23554 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23675 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23840 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23883 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24084 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24105 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24107 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24118 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24137 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24168 | 1 | — | 0310-3d-plot-3.js |
| pp | 24170 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24173 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24180 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24190 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24197 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24235 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24275 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24283 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24290 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24320 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24322 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24329 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24346 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24360 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24435 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24550 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24620 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24649 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24702 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24727 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24786 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24798 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25050 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25054 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25841 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25854 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25875 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25906 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26126 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26127 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26129 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26138 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26139 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26143 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26151 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26152 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26158 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26169 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26170 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26183 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26216 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26230 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26250 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26273 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26297 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26317 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26334 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26339 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26345 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26359 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26360 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26385 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26411 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26425 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26449 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26462 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26489 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27033 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27039 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27043 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27044 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27045 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27051 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27070 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27128 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27132 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27138 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27146 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27159 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27364 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27421 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27424 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27427 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27428 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27429 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27455 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27462 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27474 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27483 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27503 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27526 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27532 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27536 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27555 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27593 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27637 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27671 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27673 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27674 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27680 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27682 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27694 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27707 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27719 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27730 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27749 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27762 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27784 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27791 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27803 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27808 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27853 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27881 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27896 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27944 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28192 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28217 | 14 | — | 0380-user-definitions.js |
| noteNames | 28232 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28251 | 8 | — | 0380-user-definitions.js |
| noArgument | 28260 | 1 | — | 0380-user-definitions.js |
| savedForm | 28262 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28267 | 30 | — | 0380-user-definitions.js |
| renameDef | 28301 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28312 | 5 | — | 0380-user-definitions.js |
| defsNow | 28362 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28368 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28384 | 1 | — | 0380-user-definitions.js |
| openDefs | 28385 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28540 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28548 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28567 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28595 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28606 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28607 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28619 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28626 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28635 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28639 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28685 | 5 | — | 0400-history-search-selection.js |
| openHistSelect | 28693 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28714 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28726 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28739 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28752 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28753 | 28 | — | 0400-history-search-selection.js |
| selKey | 28786 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28787 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28811 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28836 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28844 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28873 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28880 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28894 | 15 | — | 0400-history-search-selection.js |
| selMore | 28909 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28982 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28987 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28999 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29000 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29016 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29025 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29062 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29076 | 7 | — | 0410-memory-keys.js |
| showMemory | 29083 | 12 | — | 0410-memory-keys.js |
| memOp | 29101 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29121 | 1 | — | 0410-memory-keys.js |
| memRecall | 29130 | 3 | — | 0410-memory-keys.js |
| memAdd | 29135 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29207 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29225 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29240 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29257 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29262 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29279 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29289 | 5 | — | 0420-what-is-new.js |
| CARDS | 29296 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29305 | 5 | — | 0420-what-is-new.js |
| closeNews | 29312 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29313 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29357 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29380 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29381 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29384 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29395 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29397 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29425 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29431 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29439 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29444 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29453 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29503 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29505 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29521 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29531 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29541 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29549 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29551 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29572 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29594 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29612 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29621 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29638 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29641 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29647 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29656 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29666 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29677 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29702 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29706 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29713 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29734 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29735 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29749 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29755 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29761 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29776 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29880 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29887 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29915 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29921 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29930 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29937 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29944 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29950 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29955 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29960 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29961 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29962 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29971 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29976 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29987 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29994 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30018 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30021 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30035 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30036 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30045 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30076 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30086 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30091 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30094 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30097 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30101 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30112 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30131 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30356 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30373 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30375 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30383 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30387 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30394 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30403 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30410 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30417 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30440 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30441 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30445 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30457 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30471 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30533 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30566 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30653 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30670 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30675 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30681 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30719 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30721 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30723 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30726 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30733 | 1 | — | 0440-everyday-calculations.js |
| grown | 30736 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30738 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30818 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30820 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30860 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30867 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30869 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30870 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30872 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30872 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30874 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30876 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30879 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30883 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30883 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30885 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30886 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30887 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30889 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30891 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30904 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30908 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30909 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30913 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30972 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 30984 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30994 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31092 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31166 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31217 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31294 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31338 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31348 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31410 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31417 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31419 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31439 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31440 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31441 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31443 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31446 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31447 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31493 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31508 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31512 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31518 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31524 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31571 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31587 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31589 | 5 | — | 0460-statistics-1.js |
| statNum | 31595 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31610 | 5 | — | 0460-statistics-1.js |
| statVal | 31619 | 4 | — | 0460-statistics-1.js |
| statPlain | 31631 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31642 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31654 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31666 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31679 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31686 | 4 | — | 0460-statistics-1.js |
| statMedian | 31696 | 1 | — | 0460-statistics-1.js |
| statSum | 31700 | 5 | — | 0460-statistics-1.js |
| statDevs | 31707 | 4 | — | 0460-statistics-1.js |
| statOne | 31712 | 17 | — | 0460-statistics-1.js |
| allSame | 31732 | 1 | — | 0460-statistics-1.js |
| statLine | 31735 | 17 | — | 0460-statistics-1.js |
| statR2 | 31755 | 9 | — | 0460-statistics-1.js |
| statModels | 31765 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31890 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31904 | 1 | — | 0460-statistics-1.js |
| notePut | 31905 | 1 | — | 0460-statistics-1.js |
| noteSum | 31906 | 1 | — | 0460-statistics-1.js |
| cellPut | 31909 | 1 | — | 0460-statistics-1.js |
| cellSum | 31910 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31911 | 21 | — | 0460-statistics-1.js |
| slipKey | 31960 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31962 | 155 | — | 0460-statistics-1.js |
| importDecode | 32134 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32152 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32173 | 7 | — | 0460-statistics-1.js |
| importParse | 32181 | 33 | — | 0460-statistics-1.js |
| importFailText | 32214 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32228 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32243 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32319 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32343 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32349 | 2 | — | 0460-statistics-1.js |
| noteWord | 32353 | 1 | — | 0460-statistics-1.js |
| noteUses | 32355 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32369 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33082 | 9 | — | 0470-statistics-2.js |
| DISTS | 33092 | 7 | — | 0470-statistics-2.js |
| distCheck | 33101 | 7 | — | 0470-statistics-2.js |
| distPdf | 33109 | 14 | — | 0470-statistics-2.js |
| distMoments | 33144 | 7 | — | 0470-statistics-2.js |
| distRange | 33151 | 8 | — | 0470-statistics-2.js |
| distExpr | 33165 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33180 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33200 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33243 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33271 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33287 | 8 | — | 0470-statistics-2.js |
| tickNum | 33295 | 1 | — | 0470-statistics-2.js |
| binStep | 33299 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33310 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33312 | 1 | — | 0470-statistics-2.js |
| statsNow | 33318 | 1 | — | 0470-statistics-2.js |
| statsWith | 33325 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33337 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33360 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33374 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34130 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34136 | 5 | — | 0470-statistics-2.js |
| unitKind | 34154 | 1 | — | 0470-statistics-2.js |
| convUnits | 34157 | 1 | — | 0470-statistics-2.js |
| unitShort | 34159 | 1 | — | 0470-statistics-2.js |
| unitName | 34161 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34163 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34164 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34166 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34168 | 4 | — | 0470-statistics-2.js |
| plainText | 34178 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34180 | 6 | — | 0470-statistics-2.js |
| currencySign | 34187 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34194 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34200 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34202 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34205 | 1 | — | 0470-statistics-2.js |
| unitParts | 34207 | 13 | — | 0470-statistics-2.js |
| unitWords | 34221 | 1 | — | 0470-statistics-2.js |
| unitFind | 34223 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34245 | 33 | — | 0470-statistics-2.js |
| openConverter | 34280 | 5 | — | 0470-statistics-2.js |
| convertPane | 34292 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34299 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34763 | 7 | — | 0480-tools-1.js |
| toolTexts | 34775 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34788 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34797 | 4 | — | 0480-tools-1.js |
| toolMoment | 34806 | 1 | — | 0480-tools-1.js |
| toolCopy | 34807 | 1 | — | 0480-tools-1.js |
| toolKeep | 34808 | 1 | — | 0480-tools-1.js |
| toolMemo | 34810 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34811 | 1 | — | 0480-tools-1.js |
| itApi | 34812 | 8 | — | 0480-tools-1.js |
| loadCAD | 34821 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34827 | 4 | — | 0480-tools-1.js |
| cadApi | 34831 | 12 | — | 0480-tools-1.js |
| openCAD | 34843 | 4 | — | 0480-tools-1.js |
| pickCad | 34849 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34874 | 8 | — | 0480-tools-1.js |
| cadArrived | 34882 | 26 | — | 0480-tools-1.js |
| loadAR | 34909 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34912 | 4 | — | 0480-tools-1.js |
| arApi | 34918 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34925 | 3 | — | 0480-tools-1.js |
| loadTech | 34931 | 4 | — | 0480-tools-1.js |
| jsonOf | 34935 | 1 | — | 0480-tools-1.js |
| techApi | 34936 | 23 | — | 0480-tools-1.js |
| openTech | 34959 | 3 | — | 0480-tools-1.js |
| openToolLine | 34963 | 1 | — | 0480-tools-1.js |
| itKindOf | 34968 | 17 | — | 0480-tools-1.js |
| itWork | 34985 | 4 | — | 0480-tools-1.js |
| itPreview | 34990 | 8 | — | 0480-tools-1.js |
| itCommit | 34999 | 13 | — | 0480-tools-1.js |
| updateItBand | 35015 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35031 | 3 | — | 0480-tools-1.js |
| useTool | 35034 | 12 | — | 0480-tools-1.js |
| toolRow | 35046 | 5 | — | 0480-tools-1.js |
| openTools | 35052 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35120 | 2 | — | 0480-tools-1.js |
| PV | 35123 | 23 | — | 0480-tools-1.js |
| PHYS | 35148 | 146 | — | 0480-tools-1.js |
| typedSig | 35296 | 8 | — | 0480-tools-1.js |
| sigRound | 35308 | 17 | — | 0480-tools-1.js |
| unitShow | 35326 | 1 | — | 0480-tools-1.js |
| supNum | 35327 | 1 | — | 0480-tools-1.js |
| unitDim | 35330 | 8 | — | 0480-tools-1.js |
| closedExpr | 35341 | 1 | — | 0480-tools-1.js |
| physValue | 35342 | 16 | — | 0480-tools-1.js |
| physParse | 35359 | 6 | — | 0480-tools-1.js |
| physAsk | 35378 | 1 | — | 0480-tools-1.js |
| physGate | 35380 | 25 | — | 0480-tools-1.js |
| physSolve | 35405 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35457 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35654 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35655 | 1 | — | 0480-tools-1.js |
| prRng | 35658 | 5 | — | 0480-tools-1.js |
| prGcd | 35663 | 1 | — | 0480-tools-1.js |
| prQ | 35664 | 1 | — | 0480-tools-1.js |
| prQtext | 35665 | 1 | — | 0480-tools-1.js |
| prPoly | 35668 | 9 | — | 0480-tools-1.js |
| prMake | 35678 | 75 | — | 0480-tools-1.js |
| prSteps | 35754 | 1 | — | 0480-tools-1.js |
| prAsk | 35755 | 6 | — | 0480-tools-1.js |
| prAnswer | 35762 | 8 | — | 0480-tools-1.js |
| prParts | 35771 | 7 | — | 0480-tools-1.js |
| prJudge | 35779 | 23 | — | 0480-tools-1.js |
| prHint | 35803 | 11 | — | 0480-tools-1.js |
| prRedo | 35814 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35815 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35816 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35820 | 2 | — | 0480-tools-1.js |
| prIsIT | 35822 | 1 | — | 0480-tools-1.js |
| prSub | 35823 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35824 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35825 | 76 | — | 0480-tools-1.js |
| prAskIT | 35901 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35927 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35939 | 18 | — | 0480-tools-1.js |
| prHintIT | 35958 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35986 | 32 | — | 0480-tools-1.js |
| itGoName | 36134 | 6 | — | 0490-tools-2.js |
| itGo | 36140 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36145 | 23 | — | 0490-tools-2.js |
| openITIndex | 36168 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36182 | 13 | — | 0490-tools-2.js |
| prPrint | 36195 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36205 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36315 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36399 | 1 | — | 0490-tools-2.js |
| cardOf | 36408 | 1 | — | 0490-tools-2.js |
| levelName | 36409 | 1 | — | 0490-tools-2.js |
| openLearn | 36410 | 31 | — | 0490-tools-2.js |
| cardGraph | 36442 | 37 | — | 0490-tools-2.js |
| cardExample | 36483 | 18 | — | 0490-tools-2.js |
| cardSection | 36501 | 1 | — | 0490-tools-2.js |
| symLearned | 36518 | 1 | — | 0490-tools-2.js |
| symDictInto | 36519 | 25 | — | 0490-tools-2.js |
| symExample | 36548 | 7 | — | 0490-tools-2.js |
| symSlider | 36556 | 28 | — | 0490-tools-2.js |
| openSymCard | 36585 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36612 | 33 | — | 0490-tools-2.js |
| openCard | 36646 | 35 | — | 0490-tools-2.js |
| autoArgs | 36682 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36683 | 27 | — | 0490-tools-2.js |
| keyWhere | 36714 | 8 | — | 0490-tools-2.js |
| howShown | 36722 | 1 | — | 0490-tools-2.js |
| howGo | 36723 | 1 | — | 0490-tools-2.js |
| howRow | 36724 | 9 | — | 0490-tools-2.js |
| cardForLine | 36734 | 24 | — | 0490-tools-2.js |
| cardKeys | 36759 | 1 | — | 0490-tools-2.js |
| cardHow | 36764 | 7 | — | 0490-tools-2.js |
| lsE | 36772 | 1 | — | 0490-tools-2.js |
| lsS | 36773 | 1 | — | 0490-tools-2.js |
| ownText | 36775 | 1 | — | 0490-tools-2.js |
| lessonFill | 36786 | 10 | — | 0490-tools-2.js |
| prHow | 36798 | 1 | — | 0490-tools-2.js |
| unitSheet | 36801 | 10 | — | 0490-tools-2.js |
| newestLine | 36814 | 1 | — | 0490-tools-2.js |
| openToolId | 36815 | 1 | — | 0490-tools-2.js |
| open3dTry | 36817 | 7 | — | 0490-tools-2.js |
| needLine | 36824 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36825 | 36 | — | 0490-tools-2.js |
| openAppCard | 36861 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36880 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36885 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36893 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36905 | 8 | — | 0500-lists.js |
| openLists | 36913 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36937 | 2 | — | 0510-result-actions.js |
| copyActs | 36939 | 1 | — | 0510-result-actions.js |
| valueSheet | 36940 | 6 | — | 0510-result-actions.js |
| resultSheet | 36954 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36967 | 7 | — | 0510-result-actions.js |
| keepResult | 36982 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36992 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37172 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37380 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37422 | 1 | — | 0520-settings.js |
| updateChips | 37423 | 12 | — | 0520-settings.js |
| fitBar | 37443 | 6 | — | 0520-settings.js |
| fitEntry | 37468 | 33 | — | 0520-settings.js |
| fieldInSight | 37503 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37513 | 10 | — | 0520-settings.js |
| precisionOther | 37524 | 6 | — | 0520-settings.js |
| cycle | 37530 | 7 | — | 0520-settings.js |
| quickNow | 37541 | 1 | — | 0520-settings.js |
| quickSheet | 37542 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37564 | 6 | — | 0520-settings.js |
| saveSettings | 37575 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37593 | 5 | — | 0530-about.js |
| shareApp | 37599 | 6 | — | 0530-about.js |
| sendFeedback | 37607 | 9 | — | 0530-about.js |
| openAbout | 37616 | 53 | — | 0530-about.js |
| loadLicenses | 37670 | 10 | — | 0530-about.js |
| openLicenses | 37680 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37709 | 1 | — | 0540-pro.js |
| proPrompt | 37715 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37752 | 5 | — | 0540-pro.js |
| openTerms | 37760 | 1 | — | 0540-pro.js |
| cautionLine | 37766 | 4 | — | 0540-pro.js |
| joinSentences | 37771 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37776 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37788 | 1 | — | 0540-pro.js |
| PRO_LINE | 37790 | 24 | — | 0540-pro.js |
| PRO_INFO | 37815 | 32 | — | 0540-pro.js |
| proFeatures | 37851 | 7 | — | 0540-pro.js |
| proIco | 37881 | 6 | — | 0540-pro.js |
| freeFeatures | 37888 | 6 | — | 0540-pro.js |
| openPro | 37894 | 7 | — | 0540-pro.js |
| proStrip | 37905 | 18 | — | 0540-pro.js |
| fillPro | 37923 | 78 | — | 0540-pro.js |
| buyPro | 38001 | 4 | — | 0540-pro.js |
| restorePro | 38005 | 5 | — | 0540-pro.js |
| proChanged | 38011 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38027 | 30 | — | 0550-export.js |
| plainNumber | 38062 | 4 | — | 0550-export.js |
| clearHistImport | 38074 | 4 | histImport | 0550-export.js |
| importHistory | 38078 | 6 | histImport | 0550-export.js |
| csvContext | 38099 | 6 | — | 0550-export.js |
| readContext | 38105 | 13 | — | 0550-export.js |
| mapSnapshot | 38118 | 1 | — | 0550-export.js |
| fitFormOk | 38123 | 1 | — | 0550-export.js |
| histArith | 38124 | 1 | — | 0550-export.js |
| histValueOk | 38125 | 1 | — | 0550-export.js |
| saysExact | 38128 | 1 | — | 0550-export.js |
| keptValueOk | 38129 | 1 | — | 0550-export.js |
| histDec | 38137 | 1 | — | 0550-export.js |
| histStale | 38148 | 1 | — | 0550-export.js |
| histOwn | 38150 | 1 | — | 0550-export.js |
| histKindCell | 38151 | 1 | — | 0550-export.js |
| histValueCell | 38159 | 1 | — | 0550-export.js |
| histSolFits | 38162 | 9 | — | 0550-export.js |
| histValueFits | 38174 | 21 | — | 0550-export.js |
| histToolFromFile | 38199 | 15 | — | 0550-export.js |
| exprForm | 38218 | 1 | — | 0550-export.js |
| histKeyExpr | 38219 | 1 | — | 0550-export.js |
| histFromComma | 38221 | 7 | — | 0550-export.js |
| histFromFile | 38232 | 6 | — | 0550-export.js |
| histExprFromFile | 38241 | 4 | — | 0550-export.js |
| histMinute | 38247 | 1 | — | 0550-export.js |
| histFileSame | 38260 | 23 | — | 0550-export.js |
| histAnswerKey | 38286 | 6 | — | 0550-export.js |
| histSameLine | 38295 | 2 | — | 0550-export.js |
| renumberRead | 38301 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38316 | 6 | — | 0550-export.js |
| parseHistoryFile | 38323 | 100 | — | 0550-export.js |
| histCsvKey | 38448 | 1 | — | 0550-export.js |
| readHistoryFile | 38457 | 85 | histPinned | 0550-export.js |
| historyFileText | 38546 | 1 | — | 0550-export.js |
| exportHistory | 38549 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38573 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38578 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38586 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38596 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38602 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38611 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38629 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38659 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38682 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38694 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38705 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38746 | 7 | — | 0570-back-pause.js |
| resetKeys | 38757 | 5 | — | 0570-back-pause.js |
| resetSheet | 38762 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38787 | 12 | — | 0570-back-pause.js |
| undoReady | 38801 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38805 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38807 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38810 | 7 | — | 0570-back-pause.js |
| resetAll | 38817 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38847 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38856 | 23 | — | 0570-back-pause.js |
| defsOf | 38879 | 1 | — | 0570-back-pause.js |
| namesGone | 38881 | 10 | — | 0570-back-pause.js |
| putBackLater | 38894 | 7 | — | 0570-back-pause.js |
| lostSheet | 38903 | 10 | — | 0570-back-pause.js |
| resetUndo | 38913 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38974 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38983 | 4 | — | 0570-back-pause.js |
| plainObj | 38987 | 1 | — | 0570-back-pause.js |
| keptInner | 38989 | 1 | — | 0570-back-pause.js |
| nameOk | 38991 | 1 | — | 0570-back-pause.js |
| textOk | 38992 | 1 | — | 0570-back-pause.js |
| defVarOk | 38993 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38994 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38997 | 2 | — | 0570-back-pause.js |
| backupValue | 39000 | 57 | — | 0570-back-pause.js |
| backupCheck | 39060 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39109 | 4 | — | 0570-back-pause.js |
| utf8Size | 39134 | 10 | — | 0570-back-pause.js |
| megabytes | 39144 | 1 | — | 0570-back-pause.js |
| groupedInt | 39145 | 1 | — | 0570-back-pause.js |
| backupOver | 39147 | 35 | — | 0570-back-pause.js |
| backupData | 39183 | 24 | — | 0570-back-pause.js |
| backupExport | 39207 | 31 | — | 0570-back-pause.js |
| backupSaved | 39239 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39253 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39271 | 13 | — | 0570-back-pause.js |
| backupArrived | 39285 | 7 | — | 0570-back-pause.js |
| backupSheet | 39293 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39323 | 1 | — | 0570-back-pause.js |
| defineEach | 39325 | 13 | — | 0570-back-pause.js |
| backupApply | 39338 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39389 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39390 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39423 | 3 | — | 0580-boot.js |
| activeSkin | 39426 | 1 | — | 0580-boot.js |
| skinFace | 39428 | 6 | — | 0580-boot.js |
| openSettingAt | 39435 | 8 | — | 0580-boot.js |
| openThemes | 39444 | 5 | — | 0580-boot.js |
| closeSkinTip | 39454 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39455 | 21 | skinTip | 0580-boot.js |
| tellBars | 39479 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39489 | 7 | — | 0580-boot.js |
| addKeyHint | 39497 | 4 | — | 0580-boot.js |
| syncKeyHints | 39501 | 6 | — | 0580-boot.js |
| fitKeyHints | 39509 | 13 | — | 0580-boot.js |
| applyTheme | 39523 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39554 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39579 | 18 | — | 0580-boot.js |
| chooseLanguage | 39600 | 5 | — | 0580-boot.js |
| langAutoLabel | 39606 | 5 | — | 0580-boot.js |
| langAutoNote | 39611 | 1 | — | 0580-boot.js |
| setLanguage | 39612 | 27 | — | 0580-boot.js |
| laterScript | 39668 | 23 | — | 0580-boot.js |
| holdTaps | 39693 | 18 | — | 0580-boot.js |
| readKatex | 39712 | 19 | — | 0580-boot.js |
| wordsMoved | 39735 | 7 | — | 0580-boot.js |
| afterStart | 39742 | 1 | — | 0580-boot.js |
| boot | 39743 | 37 | — | 0580-boot.js |
| startEngine | 39782 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39784 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39831 | 7 | — | 0580-boot.js |
