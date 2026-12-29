# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,738、ページの関数の一番上の関数 1,825、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24990 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33269 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32264 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26410 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5985 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34192 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24734 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27865 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30042 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15057 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37057 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18442 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27080 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23819 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9944 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21125 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35346 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22812 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21897 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18665 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12438 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23611 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31857 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28304 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19229 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35041 | 146 | tools | 0480-tools-1.js |
| revShells | 17921 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18185 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5283 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15761 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12608 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2954 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11684 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2457 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28485 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9079 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28603 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32136 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2248 | 8 | 2 | setPage, settingsChanged |
| sugData | 13798 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39263 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5907 | 4 | 2 | commit, commitWork |
| stopping | 5907 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39328 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2035 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3749 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5907 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13119 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13798 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37954 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38568 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 30 | 1 | applyNumFmt |
| engineReady | 3749 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2457 | 6 | 1 | applyDualKeys |
| keysFolded | 2501 | 6 | 1 | foldKeys |
| rpnKeys | 2412 | 5 | 1 | buildKeypad |
| histTouching | 1978 | 4 | 1 | histTouchEnd |
| digitsSeen | 29451 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2097 | 3 | 1 | bindPinch |
| engineName | 37466 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2629 | 2 | 1 | progBand |
| rpnEl | 2829 | 2 | 1 | rpnPaint |
| previewTimer | 3749 | 2 | 1 | exprChanged |
| busyTimer | 5907 | 2 | 1 | commitWork |
| flashTimer | 6278 | 2 | 1 | flashRecorded |
| iRad | 16175 | 2 | 1 | computeCurveSolid |
| engineError | 37466 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |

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
| pinchBusy | 2098 | 1 | — | 0080-elements-1.js |
| pinchApply | 2101 | 9 | — | 0080-elements-1.js |
| freezeLong | 2114 | 9 | — | 0080-elements-1.js |
| thawLong | 2123 | 1 | — | 0080-elements-1.js |
| bindPinch | 2124 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2234 | 1 | — | 0080-elements-1.js |
| makeKey | 2273 | 46 | — | 0080-elements-1.js |
| bindPress | 2322 | 25 | — | 0080-elements-1.js |
| openVarPop | 2350 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2362 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2368 | 1 | — | 0080-elements-1.js |
| symPage | 2372 | 23 | — | 0080-elements-1.js |
| symFields | 2396 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2413 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2459 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2482 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2483 | 12 | — | 0080-elements-1.js |
| foldKeys | 2502 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2518 | 35 | — | 0080-elements-1.js |
| setPage | 2553 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2566 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2579 | 9 | — | 0080-elements-1.js |
| progOn | 2599 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2600 | 4 | — | 0080-elements-1.js |
| progType | 2605 | 7 | — | 0080-elements-1.js |
| progInt | 2613 | 5 | — | 0080-elements-1.js |
| progParts | 2618 | 11 | — | 0080-elements-1.js |
| progBand | 2630 | 10 | progEl | 0080-elements-1.js |
| progSave | 2640 | 1 | — | 0080-elements-1.js |
| rpnClean | 2656 | 10 | — | 0080-elements-1.js |
| rpnItem | 2667 | 8 | — | 0080-elements-1.js |
| rpnLine | 2676 | 1 | — | 0080-elements-1.js |
| rpnFill | 2678 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2685 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2692 | 1 | — | 0080-elements-1.js |
| rpnSave | 2694 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2695 | 1 | — | 0080-elements-1.js |
| rpnKey | 2699 | 7 | — | 0080-elements-1.js |
| rpnArg | 2709 | 14 | — | 0080-elements-1.js |
| rpnWork | 2726 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2736 | 1 | — | 0080-elements-1.js |
| rpnTake | 2737 | 16 | — | 0080-elements-1.js |
| rpnOp | 2753 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2778 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2789 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2800 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2806 | 7 | — | 0080-elements-1.js |
| rpnShown | 2817 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2830 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2859 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2862 | 6 | — | 0080-elements-1.js |
| progRefresh | 2869 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2874 | 37 | — | 0080-elements-1.js |
| stepArrow | 2914 | 1 | — | 0080-elements-1.js |
| setExpr | 2946 | 5 | — | 0080-elements-1.js |
| nfOpts | 2955 | 1 | — | 0080-elements-1.js |
| tgt | 2959 | 1 | — | 0080-elements-1.js |
| boxed | 2959 | 1 | — | 0080-elements-1.js |
| targetChanged | 2962 | 1 | — | 0080-elements-1.js |
| boxSelected | 2964 | 1 | — | 0080-elements-1.js |
| stepOver | 2966 | 1 | — | 0080-elements-1.js |
| insert | 2967 | 34 | — | 0080-elements-1.js |
| naturalKey | 3006 | 17 | — | 0080-elements-1.js |
| naturalMove | 3025 | 11 | — | 0080-elements-1.js |
| mlOn | 3044 | 1 | — | 0080-elements-1.js |
| mlSetup | 3055 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3086 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3088 | 1 | — | 0080-elements-1.js |
| mlFromField | 3092 | 22 | — | 0080-elements-1.js |
| mlPlain | 3114 | 5 | — | 0080-elements-1.js |
| mlChanged | 3121 | 9 | — | 0080-elements-1.js |
| mlText | 3130 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3131 | 2 | — | 0080-elements-1.js |
| mlWords | 3134 | 5 | — | 0080-elements-1.js |
| mlInsert | 3140 | 14 | — | 0080-elements-1.js |
| mlAction | 3155 | 8 | — | 0080-elements-1.js |
| action | 3163 | 87 | — | 0080-elements-1.js |
| toggleKeyboard | 3251 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3366 | 14 | — | 0080-elements-1.js |
| autosize | 3380 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3402 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3409 | 15 | — | 0080-elements-1.js |
| revealX | 3424 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3447 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3482 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3483 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3519 | 1 | — | 0086-key-modes.js |
| kmParen | 3521 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3527 | 5 | — | 0086-key-modes.js |
| kmBuild | 3532 | 12 | — | 0086-key-modes.js |
| firstModes | 3553 | 5 | — | 0086-key-modes.js |
| kmTitle | 3566 | 1 | — | 0086-key-modes.js |
| kmChoose | 3567 | 5 | — | 0086-key-modes.js |
| kmSet | 3572 | 5 | — | 0086-key-modes.js |
| kmSync | 3578 | 23 | — | 0086-key-modes.js |
| kmLeave | 3602 | 1 | — | 0086-key-modes.js |
| focusExpr | 3603 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3617 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3637 | 9 | — | 0090-elements-2.js |
| givenRead | 3653 | 61 | — | 0090-elements-2.js |
| stopped | 3715 | 1 | — | 0090-elements-2.js |
| partOnly | 3717 | 14 | — | 0090-elements-2.js |
| leftOver | 3732 | 4 | — | 0090-elements-2.js |
| normalizeField | 3739 | 7 | — | 0090-elements-2.js |
| draftNow | 3751 | 1 | — | 0090-elements-2.js |
| syncTyping | 3792 | 1 | — | 0090-elements-2.js |
| widthsNow | 3797 | 1 | — | 0090-elements-2.js |
| exprChanged | 3800 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3824 | 1 | — | 0090-elements-2.js |
| asRead | 3825 | 1 | — | 0090-elements-2.js |
| treeProblem | 3833 | 28 | — | 0090-elements-2.js |
| isOpen | 3862 | 1 | — | 0090-elements-2.js |
| updateMathView | 3866 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3899 | 9 | — | 0090-elements-2.js |
| mathMarks | 3911 | 9 | — | 0090-elements-2.js |
| naturalSource | 3926 | 8 | — | 0090-elements-2.js |
| revealAt | 3934 | 10 | — | 0090-elements-2.js |
| revealIn | 3945 | 5 | — | 0090-elements-2.js |
| inputNotes | 3996 | 72 | — | 0090-elements-2.js |
| withNotes | 4070 | 10 | — | 0090-elements-2.js |
| previewFor | 4082 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4107 | 9 | — | 0090-elements-2.js |
| previewRefs | 4119 | 9 | — | 0090-elements-2.js |
| stopPreview | 4130 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4131 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4170 | 17 | — | 0090-elements-2.js |
| resultOf | 4189 | 1 | — | 0090-elements-2.js |
| shownText | 4190 | 6 | — | 0090-elements-2.js |
| displayResult | 4196 | 7 | — | 0090-elements-2.js |
| typedAgain | 4207 | 5 | — | 0090-elements-2.js |
| copyResultText | 4212 | 5 | — | 0090-elements-2.js |
| latexOf | 4220 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4254 | 20 | — | 0090-elements-2.js |
| ungroupText | 4276 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4282 | 4 | — | 0090-elements-2.js |
| resultText | 4286 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4297 | 40 | — | 0090-elements-2.js |
| supText | 4350 | 1 | — | 0090-elements-2.js |
| topApprox | 4352 | 13 | — | 0090-elements-2.js |
| answerWords | 4368 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4376 | 1 | — | 0090-elements-2.js |
| solved | 4377 | 1 | — | 0090-elements-2.js |
| resultLines | 4386 | 7 | — | 0090-elements-2.js |
| hasUnits | 4394 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4402 | 7 | — | 0090-elements-2.js |
| numberNodes | 4412 | 41 | — | 0090-elements-2.js |
| plainInto | 4454 | 14 | — | 0090-elements-2.js |
| groupText | 4474 | 14 | — | 0090-elements-2.js |
| mathWords | 4492 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4556 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4587 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4624 | 13 | — | 0090-elements-2.js |
| showResult | 4638 | 9 | — | 0090-elements-2.js |
| nearFit | 4647 | 12 | — | 0090-elements-2.js |
| showOnly | 4659 | 20 | — | 0090-elements-2.js |
| showReply | 4679 | 1 | — | 0090-elements-2.js |
| fitLines | 4682 | 37 | — | 0090-elements-2.js |
| isMathWord | 4722 | 1 | — | 0090-elements-2.js |
| mathResult | 4725 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4940 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4941 | 6 | — | 0090-elements-2.js |
| argName | 5027 | 8 | — | 0090-elements-2.js |
| argNames | 5035 | 1 | — | 0090-elements-2.js |
| kindText | 5036 | 7 | — | 0090-elements-2.js |
| localMessage | 5045 | 16 | — | 0090-elements-2.js |
| sayable | 5069 | 1 | — | 0090-elements-2.js |
| POLE | 5070 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5071 | 1 | — | 0090-elements-2.js |
| typedCall | 5073 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5077 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5088 | 1 | — | 0100-giac-1.js |
| casKind | 5092 | 4 | — | 0100-giac-1.js |
| lateReply | 5096 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5098 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5111 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5112 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5122 | 7 | — | 0100-giac-1.js |
| casHint | 5130 | 13 | — | 0100-giac-1.js |
| casLoad | 5146 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5150 | 9 | — | 0100-giac-1.js |
| casFailText | 5161 | 1 | — | 0100-giac-1.js |
| casPlain | 5168 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5169 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5174 | 6 | — | 0100-giac-1.js |
| casChecks | 5183 | 1 | — | 0100-giac-1.js |
| casSame | 5184 | 1 | — | 0100-giac-1.js |
| casClose | 5184 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5185 | 1 | — | 0100-giac-1.js |
| casCheck | 5185 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5192 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5222 | 21 | — | 0100-giac-1.js |
| casAngled | 5248 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5254 | 16 | — | 0100-giac-1.js |
| casSigned | 5273 | 9 | — | 0100-giac-1.js |
| casTry | 5283 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5431 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5454 | 65 | — | 0100-giac-1.js |
| whyNone | 5520 | 6 | — | 0100-giac-1.js |
| topArgs | 5527 | 10 | — | 0100-giac-1.js |
| orderNote | 5539 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5542 | 1 | — | 0100-giac-1.js |
| engineForm | 5543 | 1 | — | 0100-giac-1.js |
| exactAgain | 5554 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5565 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5603 | 15 | — | 0100-giac-1.js |
| quantityName | 5618 | 1 | — | 0100-giac-1.js |
| dimText | 5620 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5632 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5642 | 11 | — | 0100-giac-1.js |
| targetOf | 5654 | 19 | — | 0100-giac-1.js |
| dimSum | 5674 | 1 | — | 0100-giac-1.js |
| powersOf | 5675 | 1 | — | 0100-giac-1.js |
| sourceOf | 5677 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5696 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5697 | 1 | — | 0100-giac-1.js |
| otherKind | 5698 | 1 | — | 0100-giac-1.js |
| nearKind | 5701 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5759 | 25 | — | 0100-giac-1.js |
| showPreview | 5792 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5802 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5803 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5804 | 39 | — | 0100-giac-1.js |
| inchHint | 5846 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5860 | 1 | — | 0100-giac-1.js |
| symbolNote | 5863 | 21 | — | 0100-giac-1.js |
| inNote | 5885 | 4 | — | 0100-giac-1.js |
| inchNote | 5889 | 10 | — | 0100-giac-1.js |
| cutMessage | 5900 | 6 | — | 0100-giac-1.js |
| STARTING | 5907 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5922 | 1 | — | 0100-giac-1.js |
| fieldStep | 5923 | 1 | — | 0100-giac-1.js |
| later | 5924 | 1 | — | 0100-giac-1.js |
| waits | 5925 | 1 | — | 0100-giac-1.js |
| commit | 5946 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5965 | 5 | — | 0100-giac-1.js |
| unanswered | 5972 | 7 | — | 0100-giac-1.js |
| exactCame | 5982 | 3 | — | 0100-giac-1.js |
| commitWork | 5985 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6270 | 1 | — | 0100-giac-1.js |
| keptStale | 6271 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6275 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6279 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6290 | 11 | — | 0100-giac-1.js |
| keepLine | 6301 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6342 | 20 | — | 0100-giac-1.js |
| releaseKept | 6364 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6397 | 1 | — | 0100-giac-1.js |
| keptCut | 6404 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6455 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6480 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6513 | 16 | — | 0100-giac-1.js |
| definitionKept | 6531 | 23 | — | 0100-giac-1.js |
| definitionMade | 6554 | 11 | — | 0100-giac-1.js |
| setInput | 6565 | 12 | — | 0100-giac-1.js |
| hasAns | 6583 | 1 | — | 0110-giac-2.js |
| ansResolved | 6584 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6605 | 7 | — | 0110-giac-2.js |
| announce | 6637 | 7 | — | 0110-giac-2.js |
| formBoxes | 6670 | 1 | — | 0110-giac-2.js |
| cfRow | 6672 | 1 | — | 0110-giac-2.js |
| cfCol | 6673 | 1 | — | 0110-giac-2.js |
| cfOp | 6674 | 1 | — | 0110-giac-2.js |
| cfBig | 6675 | 1 | — | 0110-giac-2.js |
| cfT | 6676 | 1 | — | 0110-giac-2.js |
| cfLbl | 6677 | 1 | — | 0110-giac-2.js |
| textWidth | 6777 | 1 | — | 0110-giac-2.js |
| cfTeX | 6779 | 1 | — | 0110-giac-2.js |
| renderTeX | 6780 | 4 | — | 0110-giac-2.js |
| scanBox | 6788 | 11 | — | 0110-giac-2.js |
| boxText | 6800 | 5 | — | 0110-giac-2.js |
| asUnknown | 6808 | 5 | — | 0110-giac-2.js |
| formUnknown | 6816 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6818 | 9 | — | 0110-giac-2.js |
| formVar | 6828 | 5 | — | 0110-giac-2.js |
| formValue | 6833 | 10 | — | 0110-giac-2.js |
| eqNames | 6844 | 4 | — | 0110-giac-2.js |
| countEq | 6848 | 1 | — | 0110-giac-2.js |
| formProblems | 6850 | 36 | — | 0110-giac-2.js |
| formMissing | 6887 | 9 | — | 0110-giac-2.js |
| openForm | 6897 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7020 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7082 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7106 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7156 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7160 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7195 | 7 | — | 0110-giac-2.js |
| showCellPos | 7202 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7207 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7236 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7246 | 1 | — | 0110-giac-2.js |
| buildEquations | 7247 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7281 | 2 | — | 0110-giac-2.js |
| removeEquation | 7283 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7294 | 6 | — | 0110-giac-2.js |
| eqSide | 7301 | 5 | — | 0110-giac-2.js |
| solveExpr | 7306 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7320 | 4 | — | 0110-giac-2.js |
| closeForm | 7324 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7336 | 4 | — | 0110-giac-2.js |
| focusBox | 7343 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7352 | 11 | — | 0110-giac-2.js |
| formEnter | 7366 | 17 | — | 0110-giac-2.js |
| formChanged | 7383 | 68 | — | 0110-giac-2.js |
| revealResult | 7455 | 14 | — | 0110-giac-2.js |
| formInsert | 7470 | 16 | — | 0110-giac-2.js |
| formCalculate | 7486 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7519 | 8 | — | 0110-giac-2.js |
| formRestore | 7527 | 8 | — | 0110-giac-2.js |
| formRemember | 7536 | 19 | — | 0110-giac-2.js |
| keepDraft | 7558 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7563 | 5 | — | 0110-giac-2.js |
| formStep | 7569 | 14 | — | 0110-giac-2.js |
| formClear | 7583 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7594 | 23 | — | 0110-giac-2.js |
| matrixCells | 7618 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7628 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7641 | 8 | — | 0110-giac-2.js |
| tableIn | 7658 | 18 | — | 0110-giac-2.js |
| splitRow | 7676 | 1 | — | 0110-giac-2.js |
| pasteValue | 7692 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7700 | 10 | — | 0110-giac-2.js |
| pastedValues | 7711 | 7 | — | 0110-giac-2.js |
| pastedCells | 7719 | 8 | — | 0110-giac-2.js |
| pasteText | 7729 | 6 | — | 0110-giac-2.js |
| clipApi | 7738 | 1 | — | 0110-giac-2.js |
| clipShow | 7741 | 4 | — | 0110-giac-2.js |
| clipLook | 7745 | 8 | — | 0110-giac-2.js |
| clipPaste | 7753 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7766 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7835 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7844 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7873 | 27 | — | 0110-giac-2.js |
| parseBlock | 7901 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7915 | 21 | — | 0110-giac-2.js |
| formPaste | 7936 | 28 | — | 0110-giac-2.js |
| splitTop | 7966 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7977 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8020 | 9 | — | 0110-giac-2.js |
| hasX | 8035 | 1 | — | 0110-giac-2.js |
| r6 | 8036 | 1 | — | 0110-giac-2.js |
| eqVars | 8037 | 4 | — | 0110-giac-2.js |
| formGraphable | 8041 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8061 | 12 | — | 0110-giac-2.js |
| around | 8073 | 1 | — | 0110-giac-2.js |
| pairText | 8075 | 1 | — | 0110-giac-2.js |
| formGraph | 8076 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8160 | 11 | — | 0120-giac-3.js |
| plotSystem | 8172 | 15 | — | 0120-giac-3.js |
| matrixRows | 8198 | 15 | — | 0120-giac-3.js |
| graphRoute | 8213 | 39 | — | 0120-giac-3.js |
| graphOf | 8252 | 23 | — | 0120-giac-3.js |
| graphLabel | 8276 | 2 | — | 0120-giac-3.js |
| plottable | 8283 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8292 | 1 | — | 0120-giac-3.js |
| beforeClose | 8294 | 4 | — | 0120-giac-3.js |
| selectBox | 8300 | 17 | — | 0120-giac-3.js |
| firstPart | 8319 | 1 | — | 0120-giac-3.js |
| referenceParts | 8333 | 1 | — | 0120-giac-3.js |
| referenceText | 8334 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8335 | 1 | — | 0120-giac-3.js |
| lineRefs | 8337 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8338 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8365 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8387 | 1 | — | 0120-giac-3.js |
| asValue | 8390 | 1 | — | 0120-giac-3.js |
| refsPut | 8392 | 23 | — | 0120-giac-3.js |
| putAns | 8421 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8432 | 1 | — | 0120-giac-3.js |
| isOwnName | 8443 | 1 | — | 0120-giac-3.js |
| ansApart | 8444 | 1 | — | 0120-giac-3.js |
| ansFixed | 8445 | 12 | — | 0120-giac-3.js |
| ansNot | 8457 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8471 | 1 | — | 0120-giac-3.js |
| hasConstant | 8504 | 4 | — | 0120-giac-3.js |
| rowValue | 8509 | 9 | — | 0120-giac-3.js |
| wrapValue | 8523 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8526 | 7 | — | 0120-giac-3.js |
| roundHowText | 8534 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8540 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8546 | 1 | — | 0120-giac-3.js |
| sureZeros | 8551 | 6 | — | 0120-giac-3.js |
| endsOf | 8558 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8562 | 1 | — | 0120-giac-3.js |
| farFrom | 8564 | 8 | — | 0120-giac-3.js |
| halfUlp | 8573 | 1 | — | 0120-giac-3.js |
| keptValue | 8581 | 11 | — | 0120-giac-3.js |
| applyUnc | 8594 | 1 | — | 0120-giac-3.js |
| settlePM | 8599 | 1 | — | 0120-giac-3.js |
| settleUnc | 8604 | 24 | — | 0120-giac-3.js |
| pmRight | 8645 | 1 | — | 0120-giac-3.js |
| lossKind | 8646 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8661 | 1 | — | 0120-giac-3.js |
| lossFound | 8665 | 18 | — | 0120-giac-3.js |
| settleLoss | 8685 | 35 | — | 0120-giac-3.js |
| lossPreview | 8722 | 6 | — | 0120-giac-3.js |
| decParts | 8730 | 1 | — | 0120-giac-3.js |
| sigDigits | 8732 | 1 | — | 0120-giac-3.js |
| roundSig | 8734 | 1 | — | 0120-giac-3.js |
| decAgree | 8736 | 1 | — | 0120-giac-3.js |
| curPrecision | 8738 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8742 | 1 | — | 0120-giac-3.js |
| ansBack | 8758 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8775 | 1 | — | 0120-giac-3.js |
| bigGet | 8781 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8784 | 1 | — | 0120-giac-3.js |
| bigTried | 8785 | 1 | — | 0120-giac-3.js |
| hpGet | 8786 | 1 | — | 0120-giac-3.js |
| selUnc | 8790 | 5 | — | 0120-giac-3.js |
| lineUsable | 8796 | 1 | — | 0120-giac-3.js |
| refApprox | 8798 | 7 | — | 0120-giac-3.js |
| refineRefs | 8809 | 36 | — | 0120-giac-3.js |
| askExact | 8855 | 8 | — | 0120-giac-3.js |
| askValue | 8863 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8879 | 23 | — | 0120-giac-3.js |
| knowSure | 8904 | 26 | — | 0120-giac-3.js |
| sureRefs | 8931 | 6 | — | 0120-giac-3.js |
| lineAgain | 8942 | 1 | — | 0120-giac-3.js |
| ungrouped | 8943 | 1 | — | 0120-giac-3.js |
| bigExact | 8944 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8985 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8997 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9003 | 4 | — | 0120-giac-3.js |
| insertResult | 9008 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9046 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9055 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9057 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9063 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9064 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9072 | 1 | — | 0120-giac-3.js |
| renderHistory | 9080 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9119 | 6 | — | 0120-giac-3.js |
| drawOlder | 9125 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9142 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9146 | 12 | — | 0120-giac-3.js |
| historyItem | 9159 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9223 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9249 | 16 | — | 0120-giac-3.js |
| oneItems | 9272 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9273 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9274 | 11 | — | 0120-giac-3.js |
| oneLines | 9285 | 14 | — | 0120-giac-3.js |
| edgeFade | 9301 | 6 | — | 0120-giac-3.js |
| fadeSel | 9311 | 1 | — | 0120-giac-3.js |
| fadesIn | 9312 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9325 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9338 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9372 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9394 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9395 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9403 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9438 | 1 | — | 0120-giac-3.js |
| historyMenu | 9439 | 93 | — | 0120-giac-3.js |
| functionOfX | 9534 | 8 | — | 0120-giac-3.js |
| outerParens | 9543 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9558 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9617 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9627 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9639 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9654 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9659 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9672 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9674 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9687 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9690 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9711 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9717 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9718 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9725 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9755 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9756 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9760 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9778 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9896 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9944 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10133 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10195 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10230 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10251 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11365 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11379 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11382 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11388 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11389 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11406 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11410 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11411 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11423 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11433 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11495 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11535 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11668 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11705 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11712 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11713 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11725 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11726 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11727 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11728 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11734 | 27 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11761 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11773 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11780 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11796 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11850 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11892 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11901 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11910 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11919 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11929 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11945 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11953 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11959 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11975 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11979 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11991 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11992 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11994 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11997 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12003 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12019 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12020 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12022 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12029 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12050 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12061 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12072 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12095 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12105 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12115 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12122 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12130 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12131 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12180 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12184 | 11 | — | 0150-a-line-of-the.js |
| recalcNamed | 12195 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12244 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12262 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12263 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12264 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12264 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12264 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12265 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12268 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12282 | 5 | — | 0150-a-line-of-the.js |
| namesBack | 12288 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12299 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12307 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12335 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12337 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12351 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12366 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12399 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12413 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12420 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12421 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12433 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12438 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12600 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12610 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12628 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12637 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12658 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12664 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12685 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12691 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12701 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12716 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12749 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12754 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12793 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12821 | 4 | — | 0150-a-line-of-the.js |
| layers | 12825 | 17 | — | 0150-a-line-of-the.js |
| panel | 12844 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12889 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12964 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12995 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13012 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13063 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13093 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13120 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13125 | 14 | — | 0160-examples.js |
| runStarter | 13139 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13149 | 1 | — | 0160-examples.js |
| useExample | 13291 | 4 | — | 0160-examples.js |
| openExamples | 13295 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13331 | 8 | — | 0170-catalogs.js |
| readCatalog | 13346 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13412 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13420 | 7 | — | 0170-catalogs.js |
| catName | 13468 | 1 | — | 0170-catalogs.js |
| openCatalog | 13638 | 67 | — | 0170-catalogs.js |
| localName | 13710 | 8 | — | 0170-catalogs.js |
| catalogRow | 13718 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13758 | 6 | — | 0170-catalogs.js |
| argSep | 13766 | 1 | — | 0170-catalogs.js |
| syntaxText | 13767 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13778 | 4 | — | 0170-catalogs.js |
| useItem | 13782 | 5 | — | 0170-catalogs.js |
| unitText | 13825 | 5 | — | 0170-catalogs.js |
| loadSugData | 13830 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13837 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13865 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13881 | 15 | — | 0170-catalogs.js |
| unitsIn | 13898 | 14 | — | 0170-catalogs.js |
| unitNote | 13912 | 1 | — | 0170-catalogs.js |
| conversionChips | 13952 | 13 | — | 0170-catalogs.js |
| nameChips | 13967 | 40 | — | 0170-catalogs.js |
| unitCategory | 14008 | 4 | — | 0170-catalogs.js |
| showSuggest | 14012 | 11 | — | 0170-catalogs.js |
| applySuggest | 14024 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14050 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14092 | 62 | — | 0170-catalogs.js |
| argContext | 14160 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14178 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14215 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14247 | 1 | — | 0180-plot.js |
| topParts | 14249 | 12 | — | 0180-plot.js |
| topEquals | 14262 | 9 | — | 0180-plot.js |
| polarText | 14272 | 1 | — | 0180-plot.js |
| lineItems | 14274 | 28 | — | 0180-plot.js |
| equal2dKey | 14306 | 1 | — | 0180-plot.js |
| equal2dFor | 14307 | 9 | — | 0180-plot.js |
| plotItems | 14316 | 7 | — | 0180-plot.js |
| itemDefines | 14326 | 1 | — | 0180-plot.js |
| boxKind | 14341 | 1 | — | 0180-plot.js |
| tRange | 14343 | 1 | — | 0180-plot.js |
| sampleCurve | 14345 | 28 | — | 0180-plot.js |
| marchCells | 14375 | 48 | — | 0180-plot.js |
| gridAxis | 14423 | 1 | — | 0180-plot.js |
| computeImplicit | 14425 | 50 | — | 0180-plot.js |
| implicitWindow | 14476 | 8 | — | 0180-plot.js |
| shownExpr | 14487 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14499 | 1 | — | 0190-sliders.js |
| fkLetters | 14502 | 4 | — | 0190-sliders.js |
| sliderLetters | 14506 | 10 | — | 0190-sliders.js |
| withSliders | 14517 | 4 | — | 0190-sliders.js |
| sliderOf | 14524 | 9 | — | 0190-sliders.js |
| sliderSet | 14533 | 5 | — | 0190-sliders.js |
| sliderValues | 14538 | 5 | — | 0190-sliders.js |
| sliderShown | 14543 | 1 | — | 0190-sliders.js |
| sliderBox | 14546 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14674 | 22 | — | 0190-sliders.js |
| sliderGif | 14698 | 39 | — | 0190-sliders.js |
| frameWithBand | 14738 | 12 | — | 0190-sliders.js |
| closedCurve | 14752 | 6 | — | 0190-sliders.js |
| selfCrossings | 14764 | 35 | — | 0190-sliders.js |
| crossesItself | 14799 | 40 | — | 0190-sliders.js |
| polarCover | 14848 | 42 | — | 0190-sliders.js |
| overlapShare | 14890 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14930 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14961 | 1 | — | 0190-sliders.js |
| curveValue | 14962 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14983 | 23 | — | 0190-sliders.js |
| computeCurves | 15006 | 12 | — | 0190-sliders.js |
| curvesBox | 15019 | 8 | — | 0190-sliders.js |
| drawCurves | 15027 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15047 | 10 | — | 0190-sliders.js |
| openPlot | 15057 | 213 | — | 0190-sliders.js |
| openPlotWith | 15278 | 30 | — | 0190-sliders.js |
| askEngine | 15313 | 4 | — | 0190-sliders.js |
| askNumber | 15322 | 4 | — | 0190-sliders.js |
| askText | 15328 | 1 | — | 0190-sliders.js |
| withoutC | 15332 | 8 | — | 0190-sliders.js |
| applyPending | 15341 | 45 | — | 0190-sliders.js |
| compute | 15386 | 98 | — | 0190-sliders.js |
| autoView | 15484 | 50 | — | 0190-sliders.js |
| ctlRoom | 15535 | 4 | — | 0190-sliders.js |
| withoutRoom | 15540 | 5 | — | 0190-sliders.js |
| gifRoom | 15546 | 5 | — | 0190-sliders.js |
| niceStep | 15551 | 6 | — | 0190-sliders.js |
| fmt | 15558 | 7 | — | 0190-sliders.js |
| gridValues | 15567 | 8 | — | 0190-sliders.js |
| viewOk | 15576 | 4 | — | 0190-sliders.js |
| draw | 15580 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15691 | 27 | — | 0190-sliders.js |
| shortValue | 15720 | 10 | — | 0190-sliders.js |
| zoom | 15730 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15761 | 134 | — | 0190-sliders.js |
| showPoint | 15895 | 22 | — | 0190-sliders.js |
| setItems | 15918 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15950 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15998 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15999 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16004 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16023 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16027 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16028 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16043 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16072 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16086 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16111 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16173 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16178 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16179 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16181 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16185 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16197 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16211 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16217 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16226 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16252 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16270 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16294 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16306 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16315 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16318 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16320 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16328 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16348 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16371 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16379 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16381 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16395 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16421 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16423 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16429 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16451 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16453 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16473 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16496 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16502 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16509 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16531 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16562 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16568 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16578 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16610 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16630 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16632 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16642 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16660 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16668 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16675 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16692 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16704 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16717 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16719 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16724 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16730 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16731 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16733 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16734 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16741 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16751 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16759 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16811 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16832 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16837 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16845 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16860 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16892 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16961 | 65 | — | 0230-area.js |
| syncAreaBox | 17027 | 8 | — | 0230-area.js |
| setAreaOpen | 17037 | 11 | — | 0230-area.js |
| revToggled | 17050 | 11 | — | 0230-area.js |
| revFailed | 17069 | 6 | — | 0230-area.js |
| revLit | 17075 | 1 | — | 0230-area.js |
| revTo3d | 17076 | 25 | — | 0230-area.js |
| revHint | 17103 | 13 | — | 0230-area.js |
| revReady | 17118 | 7 | — | 0230-area.js |
| buildShapes | 17129 | 27 | — | 0230-area.js |
| buildShapes2d | 17156 | 1 | — | 0230-area.js |
| drawShape2d | 17159 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17171 | 23 | — | 0230-area.js |
| areaG | 17194 | 1 | — | 0230-area.js |
| areaTyped | 17198 | 1 | — | 0230-area.js |
| areaPairChanged | 17199 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17271 | 16 | — | 0230-area.js |
| findCrossings | 17291 | 44 | — | 0230-area.js |
| crossingsOver | 17338 | 12 | — | 0230-area.js |
| short | 17351 | 1 | — | 0230-area.js |
| splitRoots | 17353 | 8 | — | 0230-area.js |
| computeArea | 17364 | 12 | — | 0230-area.js |
| areaNotDrawn | 17377 | 10 | — | 0230-area.js |
| areaKey | 17388 | 4 | — | 0230-area.js |
| showAreaMode | 17392 | 7 | — | 0230-area.js |
| setAreaMode | 17399 | 11 | — | 0230-area.js |
| revealArea | 17411 | 9 | — | 0230-area.js |
| computeAreaOnly | 17421 | 95 | — | 0230-area.js |
| seriesY | 17518 | 11 | — | 0230-area.js |
| drawArea | 17529 | 88 | — | 0230-area.js |
| fmtK | 17618 | 5 | — | 0230-area.js |
| revState | 17624 | 4 | — | 0230-area.js |
| revUndoable | 17628 | 12 | — | 0230-area.js |
| revRestore | 17640 | 7 | — | 0230-area.js |
| revOpen | 17648 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17667 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17668 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17670 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17675 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17687 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17690 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17703 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17718 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17767 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17774 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17781 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17792 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17815 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17836 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17850 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17860 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17864 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17919 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17921 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18067 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18094 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18185 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18331 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18363 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18376 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18392 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18393 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18395 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18407 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18420 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18427 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18431 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18442 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18648 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18665 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18831 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18849 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18852 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18876 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18896 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18903 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18928 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18941 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19007 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19120 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19155 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19168 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19198 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19220 | 1 | — | 0260-volume.js |
| shapeTo3d | 19222 | 7 | — | 0260-volume.js |
| buildVolume3d | 19229 | 146 | — | 0260-volume.js |
| volumeAuto | 19377 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19389 | 7 | — | 0260-volume.js |
| drawSphere | 19398 | 26 | — | 0260-volume.js |
| clearVolume | 19425 | 8 | — | 0260-volume.js |
| setVolumeShade | 19435 | 15 | — | 0260-volume.js |
| solidNow | 19458 | 7 | — | 0260-volume.js |
| showSolidValues | 19465 | 17 | — | 0260-volume.js |
| solidRefresh | 19483 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19488 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19495 | 30 | — | 0260-volume.js |
| volumeSetup | 19526 | 10 | — | 0260-volume.js |
| realRegion | 19546 | 10 | — | 0260-volume.js |
| findRealRegion | 19556 | 58 | — | 0260-volume.js |
| signChanges | 19615 | 9 | — | 0260-volume.js |
| polar | 19624 | 1 | — | 0260-volume.js |
| regionExpr | 19627 | 6 | — | 0260-volume.js |
| regionNumeric | 19635 | 10 | — | 0260-volume.js |
| regionDigits | 19646 | 1 | — | 0260-volume.js |
| regionExact | 19652 | 1 | — | 0260-volume.js |
| regionIntegral | 19655 | 8 | — | 0260-volume.js |
| aboutValue | 19664 | 1 | — | 0260-volume.js |
| computeVolume | 19667 | 32 | — | 0260-volume.js |
| encOffer | 19702 | 9 | — | 0260-volume.js |
| computeSurface | 19713 | 71 | — | 0260-volume.js |
| encD | 19807 | 1 | — | 0260-volume.js |
| encGrid | 19809 | 5 | — | 0260-volume.js |
| encParts | 19815 | 22 | — | 0260-volume.js |
| encEdge | 19839 | 14 | — | 0260-volume.js |
| nearSimples | 19854 | 12 | — | 0260-volume.js |
| nearSimple | 19866 | 1 | — | 0260-volume.js |
| shiftSq | 19868 | 1 | — | 0260-volume.js |
| encValues | 19870 | 1 | — | 0260-volume.js |
| encRound | 19872 | 39 | — | 0260-volume.js |
| encRect | 19913 | 33 | — | 0260-volume.js |
| encSum | 19948 | 28 | — | 0260-volume.js |
| encNumeric | 19978 | 6 | — | 0260-volume.js |
| encText | 19985 | 12 | — | 0260-volume.js |
| encExpr | 19999 | 13 | — | 0260-volume.js |
| encIntegral | 20014 | 20 | — | 0260-volume.js |
| encRegion | 20037 | 34 | — | 0260-volume.js |
| computeEnclosed | 20072 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20162 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20163 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20176 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20188 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20209 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20211 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20311 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20384 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20401 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20401 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20403 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20411 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20426 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20434 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20440 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20475 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20485 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20497 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20581 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20587 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20596 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20675 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20677 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20686 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20711 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20742 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20808 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20828 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20841 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20852 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20853 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20859 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20917 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20918 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20918 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20919 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20920 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20921 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20922 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20959 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20973 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20974 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20980 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21004 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21013 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21048 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21055 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21058 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21065 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21083 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21090 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21118 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21124 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21125 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21315 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21328 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21378 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21386 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21402 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21436 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21454 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21455 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21462 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21468 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21480 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21485 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21500 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21519 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21540 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21590 | 10 | — | 0290-3d-plot-1.js |
| labText | 21601 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21604 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21605 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21616 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21631 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21636 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21655 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21670 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21699 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21701 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21703 | 1 | — | 0290-3d-plot-1.js |
| digits | 21705 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21715 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21719 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21726 | 29 | — | 0290-3d-plot-1.js |
| digText | 21756 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21765 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21767 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21769 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21773 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21785 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21865 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21874 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21890 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21897 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22070 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22097 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22126 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22147 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22159 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22172 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22185 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22243 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22246 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22275 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22353 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22384 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22425 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22470 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22477 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22483 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22492 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22497 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22503 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22504 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22505 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22509 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22510 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22511 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22519 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22571 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22595 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22652 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22682 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22715 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22739 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22746 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22805 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22812 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23023 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23042 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23085 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23088 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23089 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23091 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23095 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23101 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23216 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23265 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23285 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23420 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23433 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23490 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23611 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23776 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23819 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24020 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24041 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24043 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24054 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24073 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24104 | 1 | — | 0310-3d-plot-3.js |
| pp | 24106 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24109 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24116 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24126 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24133 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24171 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24211 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24219 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24226 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24256 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24258 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24265 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24282 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24296 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24371 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24486 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24556 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24585 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24638 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24663 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24722 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24734 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24986 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24990 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25777 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25790 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25811 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25842 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26062 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26063 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26065 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26074 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26075 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26077 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26080 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26081 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26087 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26098 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26099 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26112 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26145 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26159 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26179 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26202 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26226 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26246 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26263 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26268 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26274 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26288 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26289 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26306 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26332 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26346 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26370 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26383 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26410 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26954 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26960 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26964 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26965 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26966 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26972 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26991 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27049 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27053 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27059 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27067 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27080 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27285 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27342 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27345 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27348 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27349 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27350 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27376 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27383 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27395 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27404 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27424 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27447 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27453 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27457 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27476 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27514 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27558 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27592 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27594 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27595 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27601 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27603 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27615 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27628 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27640 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27651 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27670 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27683 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27705 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27712 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27724 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27729 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27774 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27802 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27817 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27865 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28113 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28138 | 14 | — | 0380-user-definitions.js |
| noteNames | 28153 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28172 | 8 | — | 0380-user-definitions.js |
| noArgument | 28181 | 1 | — | 0380-user-definitions.js |
| savedForm | 28183 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28188 | 30 | — | 0380-user-definitions.js |
| renameDef | 28222 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28233 | 5 | — | 0380-user-definitions.js |
| defsNow | 28281 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28287 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28303 | 1 | — | 0380-user-definitions.js |
| openDefs | 28304 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28459 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28467 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28486 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28514 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28525 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28526 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28538 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28545 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28554 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28558 | 27 | — | 0400-history-search-selection.js |
| openHistSelect | 28604 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28625 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28637 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28650 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28663 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28664 | 28 | — | 0400-history-search-selection.js |
| selKey | 28697 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28698 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28722 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28747 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28755 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28784 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28791 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28805 | 15 | — | 0400-history-search-selection.js |
| selMore | 28820 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28893 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28898 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28910 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28911 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28927 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28936 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28973 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28987 | 7 | — | 0410-memory-keys.js |
| showMemory | 28994 | 12 | — | 0410-memory-keys.js |
| memOp | 29012 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29032 | 1 | — | 0410-memory-keys.js |
| memRecall | 29041 | 3 | — | 0410-memory-keys.js |
| memAdd | 29046 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29118 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29136 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29151 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29168 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29173 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29190 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29200 | 5 | — | 0420-what-is-new.js |
| CARDS | 29207 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29216 | 5 | — | 0420-what-is-new.js |
| closeNews | 29223 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29224 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29268 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29291 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29292 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29295 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29306 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29308 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29336 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29342 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29350 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29355 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29364 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29414 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29416 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29432 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29442 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29452 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29460 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29462 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29483 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29505 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29523 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29532 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29549 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29552 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29558 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29567 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29577 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29588 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29613 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29617 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29624 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29645 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29646 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29660 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29666 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29672 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29687 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29791 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29798 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29826 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29832 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29841 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29848 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29855 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29861 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29866 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29871 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29872 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29873 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29882 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29887 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29898 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29905 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29929 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29932 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 29946 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 29947 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 29956 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29987 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29997 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30002 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30005 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30008 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30012 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30023 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30042 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30267 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30284 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30286 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30294 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30298 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30305 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30314 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30321 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30328 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30351 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30352 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30356 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30368 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30382 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30444 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30477 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30564 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30581 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30586 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30592 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30630 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30632 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30634 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30637 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30644 | 1 | — | 0440-everyday-calculations.js |
| grown | 30647 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30649 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30729 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30731 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30771 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30778 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30780 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30781 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30783 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30783 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30785 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30787 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30790 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30794 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30794 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30796 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30797 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30798 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30800 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30802 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30815 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30819 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30820 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30824 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30883 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30893 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30903 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31001 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31075 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31126 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31203 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31247 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31257 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31319 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31326 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31328 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31348 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31349 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31350 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31352 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31355 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31356 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31402 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31417 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31421 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31427 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31433 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31480 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31496 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31498 | 5 | — | 0460-statistics-1.js |
| statNum | 31504 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31519 | 5 | — | 0460-statistics-1.js |
| statVal | 31528 | 4 | — | 0460-statistics-1.js |
| statPlain | 31540 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31551 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31563 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31575 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31588 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31595 | 4 | — | 0460-statistics-1.js |
| statMedian | 31605 | 1 | — | 0460-statistics-1.js |
| statSum | 31609 | 5 | — | 0460-statistics-1.js |
| statOne | 31615 | 17 | — | 0460-statistics-1.js |
| allSame | 31635 | 1 | — | 0460-statistics-1.js |
| statLine | 31638 | 17 | — | 0460-statistics-1.js |
| statR2 | 31657 | 10 | — | 0460-statistics-1.js |
| statModels | 31668 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31785 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31799 | 1 | — | 0460-statistics-1.js |
| notePut | 31800 | 1 | — | 0460-statistics-1.js |
| noteSum | 31801 | 1 | — | 0460-statistics-1.js |
| cellPut | 31804 | 1 | — | 0460-statistics-1.js |
| cellSum | 31805 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31806 | 21 | — | 0460-statistics-1.js |
| slipKey | 31855 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31857 | 155 | — | 0460-statistics-1.js |
| importDecode | 32029 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32047 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32068 | 7 | — | 0460-statistics-1.js |
| importParse | 32076 | 33 | — | 0460-statistics-1.js |
| importFailText | 32109 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32123 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32138 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32214 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32238 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32244 | 2 | — | 0460-statistics-1.js |
| noteWord | 32248 | 1 | — | 0460-statistics-1.js |
| noteUses | 32250 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32264 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 32977 | 9 | — | 0470-statistics-2.js |
| DISTS | 32987 | 7 | — | 0470-statistics-2.js |
| distCheck | 32996 | 7 | — | 0470-statistics-2.js |
| distPdf | 33004 | 14 | — | 0470-statistics-2.js |
| distMoments | 33039 | 7 | — | 0470-statistics-2.js |
| distRange | 33046 | 8 | — | 0470-statistics-2.js |
| distExpr | 33060 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33075 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33095 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33138 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33166 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33182 | 8 | — | 0470-statistics-2.js |
| tickNum | 33190 | 1 | — | 0470-statistics-2.js |
| binStep | 33194 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33205 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33207 | 1 | — | 0470-statistics-2.js |
| statsNow | 33213 | 1 | — | 0470-statistics-2.js |
| statsWith | 33220 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33232 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33255 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33269 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34023 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34029 | 5 | — | 0470-statistics-2.js |
| unitKind | 34047 | 1 | — | 0470-statistics-2.js |
| convUnits | 34050 | 1 | — | 0470-statistics-2.js |
| unitShort | 34052 | 1 | — | 0470-statistics-2.js |
| unitName | 34054 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34056 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34057 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34059 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34061 | 4 | — | 0470-statistics-2.js |
| plainText | 34071 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34073 | 6 | — | 0470-statistics-2.js |
| currencySign | 34080 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34087 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34093 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34095 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34098 | 1 | — | 0470-statistics-2.js |
| unitParts | 34100 | 13 | — | 0470-statistics-2.js |
| unitWords | 34114 | 1 | — | 0470-statistics-2.js |
| unitFind | 34116 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34138 | 33 | — | 0470-statistics-2.js |
| openConverter | 34173 | 5 | — | 0470-statistics-2.js |
| convertPane | 34185 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34192 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34656 | 7 | — | 0480-tools-1.js |
| toolTexts | 34668 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34681 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34690 | 4 | — | 0480-tools-1.js |
| toolMoment | 34699 | 1 | — | 0480-tools-1.js |
| toolCopy | 34700 | 1 | — | 0480-tools-1.js |
| toolKeep | 34701 | 1 | — | 0480-tools-1.js |
| toolMemo | 34703 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34704 | 1 | — | 0480-tools-1.js |
| itApi | 34705 | 8 | — | 0480-tools-1.js |
| loadCAD | 34714 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34720 | 4 | — | 0480-tools-1.js |
| cadApi | 34724 | 12 | — | 0480-tools-1.js |
| openCAD | 34736 | 4 | — | 0480-tools-1.js |
| pickCad | 34742 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34767 | 8 | — | 0480-tools-1.js |
| cadArrived | 34775 | 26 | — | 0480-tools-1.js |
| loadAR | 34802 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34805 | 4 | — | 0480-tools-1.js |
| arApi | 34811 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34818 | 3 | — | 0480-tools-1.js |
| loadTech | 34824 | 4 | — | 0480-tools-1.js |
| jsonOf | 34828 | 1 | — | 0480-tools-1.js |
| techApi | 34829 | 23 | — | 0480-tools-1.js |
| openTech | 34852 | 3 | — | 0480-tools-1.js |
| openToolLine | 34856 | 1 | — | 0480-tools-1.js |
| itKindOf | 34861 | 17 | — | 0480-tools-1.js |
| itWork | 34878 | 4 | — | 0480-tools-1.js |
| itPreview | 34883 | 8 | — | 0480-tools-1.js |
| itCommit | 34892 | 13 | — | 0480-tools-1.js |
| updateItBand | 34908 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34924 | 3 | — | 0480-tools-1.js |
| useTool | 34927 | 12 | — | 0480-tools-1.js |
| toolRow | 34939 | 5 | — | 0480-tools-1.js |
| openTools | 34945 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35013 | 2 | — | 0480-tools-1.js |
| PV | 35016 | 23 | — | 0480-tools-1.js |
| PHYS | 35041 | 146 | — | 0480-tools-1.js |
| typedSig | 35189 | 8 | — | 0480-tools-1.js |
| sigRound | 35201 | 17 | — | 0480-tools-1.js |
| unitShow | 35219 | 1 | — | 0480-tools-1.js |
| supNum | 35220 | 1 | — | 0480-tools-1.js |
| unitDim | 35223 | 8 | — | 0480-tools-1.js |
| closedExpr | 35234 | 1 | — | 0480-tools-1.js |
| physValue | 35235 | 16 | — | 0480-tools-1.js |
| physParse | 35252 | 6 | — | 0480-tools-1.js |
| physAsk | 35271 | 1 | — | 0480-tools-1.js |
| physGate | 35273 | 21 | — | 0480-tools-1.js |
| physSolve | 35294 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35346 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35543 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35544 | 1 | — | 0480-tools-1.js |
| prRng | 35547 | 5 | — | 0480-tools-1.js |
| prGcd | 35552 | 1 | — | 0480-tools-1.js |
| prQ | 35553 | 1 | — | 0480-tools-1.js |
| prQtext | 35554 | 1 | — | 0480-tools-1.js |
| prPoly | 35557 | 9 | — | 0480-tools-1.js |
| prMake | 35567 | 75 | — | 0480-tools-1.js |
| prSteps | 35643 | 1 | — | 0480-tools-1.js |
| prAsk | 35644 | 6 | — | 0480-tools-1.js |
| prAnswer | 35651 | 8 | — | 0480-tools-1.js |
| prParts | 35660 | 7 | — | 0480-tools-1.js |
| prJudge | 35668 | 23 | — | 0480-tools-1.js |
| prHint | 35692 | 11 | — | 0480-tools-1.js |
| prRedo | 35703 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35704 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35705 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35709 | 2 | — | 0480-tools-1.js |
| prIsIT | 35711 | 1 | — | 0480-tools-1.js |
| prSub | 35712 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35713 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35714 | 76 | — | 0480-tools-1.js |
| prAskIT | 35790 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35816 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35828 | 18 | — | 0480-tools-1.js |
| prHintIT | 35847 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35875 | 32 | — | 0480-tools-1.js |
| itGoName | 36023 | 6 | — | 0490-tools-2.js |
| itGo | 36029 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36034 | 23 | — | 0490-tools-2.js |
| openITIndex | 36057 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36071 | 13 | — | 0490-tools-2.js |
| prPrint | 36084 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36094 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36204 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36288 | 1 | — | 0490-tools-2.js |
| cardOf | 36297 | 1 | — | 0490-tools-2.js |
| levelName | 36298 | 1 | — | 0490-tools-2.js |
| openLearn | 36299 | 31 | — | 0490-tools-2.js |
| cardGraph | 36331 | 37 | — | 0490-tools-2.js |
| cardExample | 36372 | 18 | — | 0490-tools-2.js |
| cardSection | 36390 | 1 | — | 0490-tools-2.js |
| symLearned | 36407 | 1 | — | 0490-tools-2.js |
| symDictInto | 36408 | 25 | — | 0490-tools-2.js |
| symExample | 36437 | 7 | — | 0490-tools-2.js |
| symSlider | 36445 | 28 | — | 0490-tools-2.js |
| openSymCard | 36474 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36501 | 33 | — | 0490-tools-2.js |
| openCard | 36535 | 35 | — | 0490-tools-2.js |
| autoArgs | 36571 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36572 | 27 | — | 0490-tools-2.js |
| keyWhere | 36603 | 8 | — | 0490-tools-2.js |
| howShown | 36611 | 1 | — | 0490-tools-2.js |
| howGo | 36612 | 1 | — | 0490-tools-2.js |
| howRow | 36613 | 9 | — | 0490-tools-2.js |
| cardForLine | 36623 | 24 | — | 0490-tools-2.js |
| cardKeys | 36648 | 1 | — | 0490-tools-2.js |
| cardHow | 36653 | 7 | — | 0490-tools-2.js |
| lsE | 36661 | 1 | — | 0490-tools-2.js |
| lsS | 36662 | 1 | — | 0490-tools-2.js |
| ownText | 36664 | 1 | — | 0490-tools-2.js |
| lessonFill | 36675 | 10 | — | 0490-tools-2.js |
| prHow | 36687 | 1 | — | 0490-tools-2.js |
| unitSheet | 36690 | 10 | — | 0490-tools-2.js |
| newestLine | 36703 | 1 | — | 0490-tools-2.js |
| openToolId | 36704 | 1 | — | 0490-tools-2.js |
| open3dTry | 36706 | 7 | — | 0490-tools-2.js |
| needLine | 36713 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36714 | 36 | — | 0490-tools-2.js |
| openAppCard | 36750 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36769 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36774 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36782 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36794 | 8 | — | 0500-lists.js |
| openLists | 36802 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36826 | 2 | — | 0510-result-actions.js |
| copyActs | 36828 | 1 | — | 0510-result-actions.js |
| valueSheet | 36829 | 6 | — | 0510-result-actions.js |
| resultSheet | 36843 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36856 | 7 | — | 0510-result-actions.js |
| keepResult | 36871 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36881 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37057 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37265 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37307 | 1 | — | 0520-settings.js |
| updateChips | 37308 | 12 | — | 0520-settings.js |
| fitBar | 37328 | 6 | — | 0520-settings.js |
| fitEntry | 37353 | 31 | — | 0520-settings.js |
| fieldInSight | 37386 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37396 | 10 | — | 0520-settings.js |
| precisionOther | 37407 | 6 | — | 0520-settings.js |
| cycle | 37413 | 7 | — | 0520-settings.js |
| quickNow | 37424 | 1 | — | 0520-settings.js |
| quickSheet | 37425 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37447 | 6 | — | 0520-settings.js |
| saveSettings | 37458 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37476 | 5 | — | 0530-about.js |
| shareApp | 37482 | 6 | — | 0530-about.js |
| sendFeedback | 37490 | 9 | — | 0530-about.js |
| openAbout | 37499 | 53 | — | 0530-about.js |
| loadLicenses | 37553 | 10 | — | 0530-about.js |
| openLicenses | 37563 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37592 | 1 | — | 0540-pro.js |
| proPrompt | 37598 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37635 | 5 | — | 0540-pro.js |
| openTerms | 37643 | 1 | — | 0540-pro.js |
| cautionLine | 37649 | 4 | — | 0540-pro.js |
| joinSentences | 37654 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37659 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37671 | 1 | — | 0540-pro.js |
| PRO_LINE | 37673 | 24 | — | 0540-pro.js |
| PRO_INFO | 37698 | 32 | — | 0540-pro.js |
| proFeatures | 37734 | 7 | — | 0540-pro.js |
| proIco | 37764 | 6 | — | 0540-pro.js |
| freeFeatures | 37771 | 6 | — | 0540-pro.js |
| openPro | 37777 | 7 | — | 0540-pro.js |
| proStrip | 37788 | 18 | — | 0540-pro.js |
| fillPro | 37806 | 78 | — | 0540-pro.js |
| buyPro | 37884 | 4 | — | 0540-pro.js |
| restorePro | 37888 | 5 | — | 0540-pro.js |
| proChanged | 37894 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37910 | 30 | — | 0550-export.js |
| plainNumber | 37945 | 4 | — | 0550-export.js |
| clearHistImport | 37957 | 4 | histImport | 0550-export.js |
| importHistory | 37961 | 6 | histImport | 0550-export.js |
| csvContext | 37982 | 6 | — | 0550-export.js |
| readContext | 37988 | 13 | — | 0550-export.js |
| mapSnapshot | 38001 | 1 | — | 0550-export.js |
| fitFormOk | 38006 | 1 | — | 0550-export.js |
| histArith | 38007 | 1 | — | 0550-export.js |
| histValueOk | 38008 | 1 | — | 0550-export.js |
| saysExact | 38011 | 1 | — | 0550-export.js |
| keptValueOk | 38012 | 1 | — | 0550-export.js |
| histDec | 38020 | 1 | — | 0550-export.js |
| histKindCell | 38028 | 1 | — | 0550-export.js |
| histValueCell | 38036 | 1 | — | 0550-export.js |
| histSolFits | 38039 | 9 | — | 0550-export.js |
| histValueFits | 38051 | 21 | — | 0550-export.js |
| histToolFromFile | 38076 | 15 | — | 0550-export.js |
| exprForm | 38095 | 1 | — | 0550-export.js |
| histKeyExpr | 38096 | 1 | — | 0550-export.js |
| histFromComma | 38098 | 7 | — | 0550-export.js |
| histFromFile | 38109 | 6 | — | 0550-export.js |
| histExprFromFile | 38118 | 4 | — | 0550-export.js |
| histMinute | 38124 | 1 | — | 0550-export.js |
| histFileSame | 38137 | 23 | — | 0550-export.js |
| histAnswerKey | 38163 | 6 | — | 0550-export.js |
| histSameLine | 38172 | 2 | — | 0550-export.js |
| renumberRead | 38178 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38193 | 6 | — | 0550-export.js |
| parseHistoryFile | 38200 | 98 | — | 0550-export.js |
| histCsvKey | 38323 | 1 | — | 0550-export.js |
| readHistoryFile | 38332 | 85 | histPinned | 0550-export.js |
| historyFileText | 38421 | 1 | — | 0550-export.js |
| exportHistory | 38424 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38448 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38453 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38461 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38471 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38477 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38486 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38504 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38534 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38557 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38569 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38580 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38621 | 7 | — | 0570-back-pause.js |
| resetKeys | 38632 | 5 | — | 0570-back-pause.js |
| resetSheet | 38637 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38662 | 12 | — | 0570-back-pause.js |
| undoReady | 38676 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38680 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38682 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38685 | 7 | — | 0570-back-pause.js |
| resetAll | 38692 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38722 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38731 | 23 | — | 0570-back-pause.js |
| defsOf | 38754 | 1 | — | 0570-back-pause.js |
| namesGone | 38756 | 10 | — | 0570-back-pause.js |
| putBackLater | 38769 | 7 | — | 0570-back-pause.js |
| lostSheet | 38778 | 10 | — | 0570-back-pause.js |
| resetUndo | 38788 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38849 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38858 | 4 | — | 0570-back-pause.js |
| plainObj | 38862 | 1 | — | 0570-back-pause.js |
| keptInner | 38864 | 1 | — | 0570-back-pause.js |
| nameOk | 38866 | 1 | — | 0570-back-pause.js |
| textOk | 38867 | 1 | — | 0570-back-pause.js |
| defVarOk | 38868 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38869 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38872 | 2 | — | 0570-back-pause.js |
| backupValue | 38875 | 57 | — | 0570-back-pause.js |
| backupCheck | 38935 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38984 | 4 | — | 0570-back-pause.js |
| utf8Size | 39009 | 10 | — | 0570-back-pause.js |
| megabytes | 39019 | 1 | — | 0570-back-pause.js |
| groupedInt | 39020 | 1 | — | 0570-back-pause.js |
| backupOver | 39022 | 35 | — | 0570-back-pause.js |
| backupData | 39058 | 24 | — | 0570-back-pause.js |
| backupExport | 39082 | 31 | — | 0570-back-pause.js |
| backupSaved | 39114 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39128 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39146 | 13 | — | 0570-back-pause.js |
| backupArrived | 39160 | 7 | — | 0570-back-pause.js |
| backupSheet | 39168 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39198 | 1 | — | 0570-back-pause.js |
| defineEach | 39200 | 13 | — | 0570-back-pause.js |
| backupApply | 39213 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39264 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39265 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39298 | 3 | — | 0580-boot.js |
| activeSkin | 39301 | 1 | — | 0580-boot.js |
| skinFace | 39303 | 6 | — | 0580-boot.js |
| openSettingAt | 39310 | 8 | — | 0580-boot.js |
| openThemes | 39319 | 5 | — | 0580-boot.js |
| closeSkinTip | 39329 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39330 | 21 | skinTip | 0580-boot.js |
| tellBars | 39354 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39364 | 7 | — | 0580-boot.js |
| addKeyHint | 39372 | 4 | — | 0580-boot.js |
| syncKeyHints | 39376 | 6 | — | 0580-boot.js |
| fitKeyHints | 39384 | 13 | — | 0580-boot.js |
| applyTheme | 39398 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39429 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39454 | 18 | — | 0580-boot.js |
| chooseLanguage | 39475 | 5 | — | 0580-boot.js |
| langAutoLabel | 39481 | 5 | — | 0580-boot.js |
| langAutoNote | 39486 | 1 | — | 0580-boot.js |
| setLanguage | 39487 | 27 | — | 0580-boot.js |
| laterScript | 39543 | 23 | — | 0580-boot.js |
| holdTaps | 39568 | 18 | — | 0580-boot.js |
| readKatex | 39587 | 19 | — | 0580-boot.js |
| wordsMoved | 39610 | 7 | — | 0580-boot.js |
| afterStart | 39617 | 1 | — | 0580-boot.js |
| boot | 39618 | 36 | — | 0580-boot.js |
| startEngine | 39656 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39658 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39705 | 7 | — | 0580-boot.js |
