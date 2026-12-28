# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,643、ページの関数の一番上の関数 1,817、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24997 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33178 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32196 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26417 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5934 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34101 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24741 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27872 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29999 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15067 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36970 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18449 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27087 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23826 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9921 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21132 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35252 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22819 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21904 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18672 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12445 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23618 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31789 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28301 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19236 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34947 | 146 | tools | 0480-tools-1.js |
| revShells | 17928 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18192 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5230 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15771 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12615 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1933 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2928 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1754 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11663 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1940 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2433 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28482 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9029 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2895 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28595 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32068 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1937 | 61 | 2 | keepLine, releaseKept |
| histSel | 1914 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1942 | 8 | 2 | liveCell, liveCellOff |
| page | 2224 | 8 | 2 | setPage, settingsChanged |
| sugData | 13807 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1916 | 5 | 2 | memAdd, memOp |
| backupTip | 39170 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1914 | 4 | 2 | closeNews, showNews |
| fromBand | 1943 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5856 | 4 | 2 | commit, commitWork |
| stopping | 5856 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39235 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1914 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1942 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2013 | 2 | 2 | autoFold, foldKeys |
| refitT | 903 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 989 | 1 | 2 | openSettings, saveSettings |
| livePending | 1941 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3714 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5856 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13128 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13807 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37864 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38478 | 1 | 2 | fileSaved, saveText |
| S | 952 | 81 | 1 | openSettings |
| NF | 1021 | 46 | 1 | applyNumFmt |
| commaMode | 1021 | 30 | 1 | applyNumFmt |
| engineReady | 3714 | 13 | 1 | tryEngine |
| ansNos | 1772 | 10 | 1 | setAnsNos |
| PRO | 1312 | 6 | 1 | proChanged |
| dualKeys | 2433 | 6 | 1 | applyDualKeys |
| keysFolded | 2477 | 6 | 1 | foldKeys |
| rpnKeys | 2388 | 5 | 1 | buildKeypad |
| histTouching | 1956 | 4 | 1 | histTouchEnd |
| digitsSeen | 29415 | 4 | 1 | digitsMark |
| histReveal | 1946 | 3 | 1 | revealHistLine |
| pinch | 2073 | 3 | 1 | bindPinch |
| engineName | 37376 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1941 | 2 | 1 | showPreview |
| progEl | 2605 | 2 | 1 | progBand |
| rpnEl | 2805 | 2 | 1 | rpnPaint |
| previewTimer | 3714 | 2 | 1 | exprChanged |
| busyTimer | 5856 | 2 | 1 | commitWork |
| flashTimer | 6227 | 2 | 1 | flashRecorded |
| iRad | 16182 | 2 | 1 | computeCurveSolid |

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
| setAnsFromPage | 598 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 881 | 1 | — | 0040-settings.js |
| clampText | 882 | 1 | — | 0040-settings.js |
| textFactor | 883 | 1 | — | 0040-settings.js |
| textScale | 884 | 1 | — | 0040-settings.js |
| histScale | 885 | 1 | — | 0040-settings.js |
| wrapMode | 893 | 1 | — | 0040-settings.js |
| wrapChars | 894 | 1 | — | 0040-settings.js |
| applyWrap | 895 | 5 | — | 0040-settings.js |
| applyTextSize | 904 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 920 | 5 | refitT | 0040-settings.js |
| setTextFactor | 927 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1003 | 4 | — | 0050-number-format.js |
| localeFormat | 1010 | 11 | — | 0050-number-format.js |
| groupLike | 1028 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1043 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1085 | 14 | — | 0050-number-format.js |
| isDigit | 1099 | 1 | — | 0050-number-format.js |
| dotInComma | 1101 | 1 | — | 0050-number-format.js |
| ungroupDots | 1107 | 5 | — | 0050-number-format.js |
| unApart | 1115 | 1 | — | 0050-number-format.js |
| toInternal | 1116 | 12 | — | 0050-number-format.js |
| basedPoint | 1129 | 1 | — | 0050-number-format.js |
| toDisplay | 1134 | 1 | — | 0050-number-format.js |
| answerDisplay | 1136 | 1 | — | 0050-number-format.js |
| withSigns | 1137 | 7 | — | 0050-number-format.js |
| displayed | 1144 | 8 | — | 0050-number-format.js |
| mathSource | 1169 | 13 | — | 0050-number-format.js |
| commaMath | 1183 | 17 | — | 0050-number-format.js |
| decSign | 1201 | 1 | — | 0050-number-format.js |
| digitSpaces | 1213 | 27 | — | 0050-number-format.js |
| groupedRun | 1243 | 11 | — | 0050-number-format.js |
| barsProblem | 1257 | 5 | — | 0050-number-format.js |
| formatProblem | 1263 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1313 | 8 | — | 0060-pro.js |
| proOffered | 1321 | 1 | — | 0060-pro.js |
| hasPro | 1322 | 1 | — | 0060-pro.js |
| proGate | 1393 | 6 | — | 0060-pro.js |
| maxPrecision | 1399 | 1 | — | 0060-pro.js |
| try3dLeft | 1409 | 4 | — | 0060-pro.js |
| can3d | 1413 | 1 | — | 0060-pro.js |
| may3d | 1415 | 1 | — | 0060-pro.js |
| open3dOk | 1417 | 6 | — | 0060-pro.js |
| startTry3d | 1423 | 6 | — | 0060-pro.js |
| endTry3d | 1430 | 7 | — | 0060-pro.js |
| showTry3d | 1437 | 1 | — | 0060-pro.js |
| trycadLeft | 1442 | 1 | — | 0060-pro.js |
| trycadMark | 1446 | 1 | — | 0060-pro.js |
| trycadWasOn | 1447 | 1 | — | 0060-pro.js |
| cadOk | 1448 | 12 | — | 0060-pro.js |
| endTrycad | 1460 | 6 | — | 0060-pro.js |
| left3d | 1468 | 6 | — | 0060-pro.js |
| reviewApi | 1498 | 4 | — | 0060-pro.js |
| reviewRec | 1502 | 1 | — | 0060-pro.js |
| installTime | 1510 | 6 | — | 0060-pro.js |
| reviewWhy | 1517 | 22 | — | 0060-pro.js |
| reviewMoment | 1540 | 6 | — | 0060-pro.js |
| askReview | 1546 | 6 | — | 0060-pro.js |
| reviewNote | 1552 | 1 | — | 0060-pro.js |
| noteUse | 1558 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1563 | 9 | — | 0060-pro.js |
| reviewDone | 1573 | 7 | — | 0060-pro.js |
| decimalsOnly | 1587 | 1 | — | 0060-pro.js |
| withFraction | 1589 | 1 | — | 0060-pro.js |
| optsFor | 1590 | 4 | — | 0060-pro.js |
| addNotes | 1597 | 4 | — | 0060-pro.js |
| exactBeside | 1604 | 4 | — | 0060-pro.js |
| plainerForms | 1608 | 19 | — | 0060-pro.js |
| engineOpts | 1627 | 7 | — | 0060-pro.js |
| timeLimit | 1659 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1677 | 14 | — | 0070-history.js |
| histLineCheck | 1719 | 16 | — | 0070-history.js |
| validAnsNo | 1735 | 1 | — | 0070-history.js |
| histNoOf | 1753 | 1 | — | 0070-history.js |
| numberLines | 1756 | 6 | histNo | 0070-history.js |
| ansSkip | 1771 | 1 | — | 0070-history.js |
| setAnsNos | 1780 | 4 | ansNos | 0070-history.js |
| ansOf | 1786 | 13 | — | 0070-history.js |
| ansFollowHistory | 1801 | 9 | — | 0070-history.js |
| ansOfNow | 1811 | 7 | — | 0070-history.js |
| keepAsAns | 1820 | 15 | — | 0070-history.js |
| ansAgain | 1835 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1858 | 6 | — | 0070-history.js |
| ansNowAt | 1865 | 6 | — | 0070-history.js |
| toAsk | 1886 | 1 | — | 0070-history.js |
| askUses | 1887 | 16 | — | 0070-history.js |
| saveHistoryNow | 1904 | 1 | — | 0070-history.js |
| trimHistory | 1907 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1967 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1973 | 1 | — | 0080-elements-1.js |
| histUser | 1974 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1975 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2001 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2016 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2027 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2049 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2055 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2074 | 1 | — | 0080-elements-1.js |
| pinchApply | 2077 | 9 | — | 0080-elements-1.js |
| freezeLong | 2090 | 9 | — | 0080-elements-1.js |
| thawLong | 2099 | 1 | — | 0080-elements-1.js |
| bindPinch | 2100 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2210 | 1 | — | 0080-elements-1.js |
| makeKey | 2249 | 46 | — | 0080-elements-1.js |
| bindPress | 2298 | 25 | — | 0080-elements-1.js |
| openVarPop | 2326 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2338 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2344 | 1 | — | 0080-elements-1.js |
| symPage | 2348 | 23 | — | 0080-elements-1.js |
| symFields | 2372 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2389 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2435 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2458 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2459 | 12 | — | 0080-elements-1.js |
| foldKeys | 2478 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2494 | 35 | — | 0080-elements-1.js |
| setPage | 2529 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2542 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2555 | 9 | — | 0080-elements-1.js |
| progOn | 2575 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2576 | 4 | — | 0080-elements-1.js |
| progType | 2581 | 7 | — | 0080-elements-1.js |
| progInt | 2589 | 5 | — | 0080-elements-1.js |
| progParts | 2594 | 11 | — | 0080-elements-1.js |
| progBand | 2606 | 10 | progEl | 0080-elements-1.js |
| progSave | 2616 | 1 | — | 0080-elements-1.js |
| rpnClean | 2632 | 10 | — | 0080-elements-1.js |
| rpnItem | 2643 | 8 | — | 0080-elements-1.js |
| rpnLine | 2652 | 1 | — | 0080-elements-1.js |
| rpnFill | 2654 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2661 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2668 | 1 | — | 0080-elements-1.js |
| rpnSave | 2670 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2671 | 1 | — | 0080-elements-1.js |
| rpnKey | 2675 | 7 | — | 0080-elements-1.js |
| rpnArg | 2685 | 14 | — | 0080-elements-1.js |
| rpnWork | 2702 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2712 | 1 | — | 0080-elements-1.js |
| rpnTake | 2713 | 16 | — | 0080-elements-1.js |
| rpnOp | 2729 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2754 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2765 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2776 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2782 | 7 | — | 0080-elements-1.js |
| rpnShown | 2793 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2806 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2835 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2838 | 6 | — | 0080-elements-1.js |
| progRefresh | 2845 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2850 | 37 | — | 0080-elements-1.js |
| offerUndo | 2896 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2901 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2919 | 6 | — | 0080-elements-1.js |
| nfOpts | 2929 | 1 | — | 0080-elements-1.js |
| tgt | 2933 | 1 | — | 0080-elements-1.js |
| boxed | 2933 | 1 | — | 0080-elements-1.js |
| targetChanged | 2936 | 1 | — | 0080-elements-1.js |
| boxSelected | 2938 | 1 | — | 0080-elements-1.js |
| stepOver | 2940 | 1 | — | 0080-elements-1.js |
| insert | 2941 | 34 | — | 0080-elements-1.js |
| naturalKey | 2980 | 17 | — | 0080-elements-1.js |
| naturalMove | 2999 | 11 | — | 0080-elements-1.js |
| mlOn | 3018 | 1 | — | 0080-elements-1.js |
| mlSetup | 3029 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3060 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3062 | 1 | — | 0080-elements-1.js |
| mlFromField | 3066 | 22 | — | 0080-elements-1.js |
| mlPlain | 3088 | 5 | — | 0080-elements-1.js |
| mlChanged | 3095 | 9 | — | 0080-elements-1.js |
| mlText | 3104 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3105 | 2 | — | 0080-elements-1.js |
| mlWords | 3108 | 5 | — | 0080-elements-1.js |
| mlInsert | 3114 | 14 | — | 0080-elements-1.js |
| mlAction | 3129 | 8 | — | 0080-elements-1.js |
| action | 3137 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3227 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3346 | 14 | — | 0080-elements-1.js |
| autosize | 3360 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3382 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3389 | 15 | — | 0080-elements-1.js |
| revealX | 3404 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3427 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3462 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3463 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3499 | 1 | — | 0086-key-modes.js |
| kmParen | 3501 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3507 | 5 | — | 0086-key-modes.js |
| kmBuild | 3512 | 12 | — | 0086-key-modes.js |
| firstModes | 3525 | 5 | — | 0086-key-modes.js |
| kmTitle | 3538 | 1 | — | 0086-key-modes.js |
| kmChoose | 3539 | 5 | — | 0086-key-modes.js |
| kmSet | 3544 | 4 | — | 0086-key-modes.js |
| kmSync | 3549 | 23 | — | 0086-key-modes.js |
| kmLeave | 3573 | 1 | — | 0086-key-modes.js |
| focusExpr | 3574 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3588 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3608 | 9 | — | 0090-elements-2.js |
| givenExpr | 3624 | 55 | — | 0090-elements-2.js |
| stopped | 3680 | 1 | — | 0090-elements-2.js |
| partOnly | 3682 | 14 | — | 0090-elements-2.js |
| leftOver | 3697 | 4 | — | 0090-elements-2.js |
| normalizeField | 3704 | 7 | — | 0090-elements-2.js |
| draftNow | 3716 | 1 | — | 0090-elements-2.js |
| noteField | 3721 | 9 | — | 0090-elements-2.js |
| stepField | 3730 | 13 | — | 0090-elements-2.js |
| syncTyping | 3782 | 1 | — | 0090-elements-2.js |
| widthsNow | 3786 | 1 | — | 0090-elements-2.js |
| exprChanged | 3789 | 22 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3813 | 1 | — | 0090-elements-2.js |
| asRead | 3814 | 1 | — | 0090-elements-2.js |
| treeProblem | 3822 | 28 | — | 0090-elements-2.js |
| isOpen | 3851 | 1 | — | 0090-elements-2.js |
| updateMathView | 3855 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3888 | 9 | — | 0090-elements-2.js |
| mathMarks | 3900 | 9 | — | 0090-elements-2.js |
| naturalSource | 3915 | 8 | — | 0090-elements-2.js |
| revealAt | 3923 | 10 | — | 0090-elements-2.js |
| revealIn | 3934 | 5 | — | 0090-elements-2.js |
| inputNotes | 3985 | 72 | — | 0090-elements-2.js |
| withNotes | 4059 | 10 | — | 0090-elements-2.js |
| previewFor | 4071 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4096 | 9 | — | 0090-elements-2.js |
| previewRefs | 4108 | 9 | — | 0090-elements-2.js |
| stopPreview | 4119 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4120 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4159 | 17 | — | 0090-elements-2.js |
| resultOf | 4178 | 1 | — | 0090-elements-2.js |
| shownText | 4179 | 6 | — | 0090-elements-2.js |
| displayResult | 4185 | 7 | — | 0090-elements-2.js |
| typedAgain | 4196 | 5 | — | 0090-elements-2.js |
| copyResultText | 4201 | 5 | — | 0090-elements-2.js |
| latexOf | 4209 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4243 | 20 | — | 0090-elements-2.js |
| ungroupText | 4265 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4271 | 4 | — | 0090-elements-2.js |
| resultText | 4275 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4286 | 40 | — | 0090-elements-2.js |
| supText | 4339 | 1 | — | 0090-elements-2.js |
| topApprox | 4341 | 13 | — | 0090-elements-2.js |
| answerWords | 4357 | 6 | — | 0090-elements-2.js |
| resultLines | 4364 | 7 | — | 0090-elements-2.js |
| hasUnits | 4372 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4380 | 7 | — | 0090-elements-2.js |
| numberNodes | 4390 | 41 | — | 0090-elements-2.js |
| plainInto | 4432 | 14 | — | 0090-elements-2.js |
| groupText | 4452 | 14 | — | 0090-elements-2.js |
| mathWords | 4470 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4534 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4565 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4602 | 7 | — | 0090-elements-2.js |
| showResult | 4609 | 20 | — | 0090-elements-2.js |
| showReply | 4629 | 1 | — | 0090-elements-2.js |
| fitLines | 4632 | 34 | — | 0090-elements-2.js |
| isMathWord | 4669 | 1 | — | 0090-elements-2.js |
| mathResult | 4672 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4887 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4888 | 6 | — | 0090-elements-2.js |
| argName | 4974 | 8 | — | 0090-elements-2.js |
| argNames | 4982 | 1 | — | 0090-elements-2.js |
| kindText | 4983 | 7 | — | 0090-elements-2.js |
| localMessage | 4992 | 16 | — | 0090-elements-2.js |
| sayable | 5016 | 1 | — | 0090-elements-2.js |
| POLE | 5017 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5018 | 1 | — | 0090-elements-2.js |
| typedCall | 5020 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5024 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5035 | 1 | — | 0100-giac-1.js |
| casKind | 5039 | 4 | — | 0100-giac-1.js |
| lateReply | 5043 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5045 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5058 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5059 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5069 | 7 | — | 0100-giac-1.js |
| casHint | 5077 | 13 | — | 0100-giac-1.js |
| casLoad | 5093 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5097 | 9 | — | 0100-giac-1.js |
| casFailText | 5108 | 1 | — | 0100-giac-1.js |
| casPlain | 5115 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5116 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5121 | 6 | — | 0100-giac-1.js |
| casChecks | 5130 | 1 | — | 0100-giac-1.js |
| casSame | 5131 | 1 | — | 0100-giac-1.js |
| casClose | 5131 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5132 | 1 | — | 0100-giac-1.js |
| casCheck | 5132 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5139 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5169 | 21 | — | 0100-giac-1.js |
| casAngled | 5195 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5201 | 16 | — | 0100-giac-1.js |
| casSigned | 5220 | 9 | — | 0100-giac-1.js |
| casTry | 5230 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5378 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5401 | 65 | — | 0100-giac-1.js |
| whyNone | 5467 | 6 | — | 0100-giac-1.js |
| topArgs | 5474 | 10 | — | 0100-giac-1.js |
| orderNote | 5486 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5489 | 1 | — | 0100-giac-1.js |
| engineForm | 5490 | 1 | — | 0100-giac-1.js |
| exactAgain | 5501 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5512 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5550 | 15 | — | 0100-giac-1.js |
| quantityName | 5565 | 1 | — | 0100-giac-1.js |
| dimText | 5567 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5579 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5589 | 11 | — | 0100-giac-1.js |
| targetOf | 5601 | 19 | — | 0100-giac-1.js |
| dimSum | 5621 | 1 | — | 0100-giac-1.js |
| powersOf | 5622 | 1 | — | 0100-giac-1.js |
| sourceOf | 5624 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5643 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5644 | 1 | — | 0100-giac-1.js |
| otherKind | 5645 | 1 | — | 0100-giac-1.js |
| nearKind | 5648 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5706 | 25 | — | 0100-giac-1.js |
| showPreview | 5739 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5751 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5752 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5753 | 39 | — | 0100-giac-1.js |
| inchHint | 5795 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5809 | 1 | — | 0100-giac-1.js |
| symbolNote | 5812 | 21 | — | 0100-giac-1.js |
| inNote | 5834 | 4 | — | 0100-giac-1.js |
| inchNote | 5838 | 10 | — | 0100-giac-1.js |
| cutMessage | 5849 | 6 | — | 0100-giac-1.js |
| STARTING | 5856 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5871 | 1 | — | 0100-giac-1.js |
| fieldStep | 5872 | 1 | — | 0100-giac-1.js |
| later | 5873 | 1 | — | 0100-giac-1.js |
| waits | 5874 | 1 | — | 0100-giac-1.js |
| commit | 5895 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5914 | 5 | — | 0100-giac-1.js |
| unanswered | 5921 | 7 | — | 0100-giac-1.js |
| exactCame | 5931 | 3 | — | 0100-giac-1.js |
| commitWork | 5934 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6219 | 1 | — | 0100-giac-1.js |
| keptStale | 6220 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6224 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6228 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6239 | 11 | — | 0100-giac-1.js |
| keepLine | 6250 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6291 | 20 | — | 0100-giac-1.js |
| releaseKept | 6313 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6345 | 1 | — | 0100-giac-1.js |
| keptCut | 6352 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6403 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6428 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6461 | 16 | — | 0100-giac-1.js |
| definitionKept | 6479 | 23 | — | 0100-giac-1.js |
| definitionMade | 6502 | 11 | — | 0100-giac-1.js |
| setInput | 6513 | 12 | — | 0100-giac-1.js |
| hasAns | 6531 | 1 | — | 0110-giac-2.js |
| ansResolved | 6532 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6553 | 7 | — | 0110-giac-2.js |
| announce | 6585 | 7 | — | 0110-giac-2.js |
| formBoxes | 6618 | 1 | — | 0110-giac-2.js |
| cfRow | 6620 | 1 | — | 0110-giac-2.js |
| cfCol | 6621 | 1 | — | 0110-giac-2.js |
| cfOp | 6622 | 1 | — | 0110-giac-2.js |
| cfBig | 6623 | 1 | — | 0110-giac-2.js |
| cfT | 6624 | 1 | — | 0110-giac-2.js |
| cfLbl | 6625 | 1 | — | 0110-giac-2.js |
| textWidth | 6725 | 1 | — | 0110-giac-2.js |
| cfTeX | 6727 | 1 | — | 0110-giac-2.js |
| renderTeX | 6728 | 4 | — | 0110-giac-2.js |
| scanBox | 6736 | 11 | — | 0110-giac-2.js |
| boxText | 6748 | 5 | — | 0110-giac-2.js |
| asUnknown | 6756 | 5 | — | 0110-giac-2.js |
| formUnknown | 6764 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6766 | 9 | — | 0110-giac-2.js |
| formVar | 6776 | 5 | — | 0110-giac-2.js |
| formValue | 6781 | 10 | — | 0110-giac-2.js |
| eqNames | 6792 | 4 | — | 0110-giac-2.js |
| countEq | 6796 | 1 | — | 0110-giac-2.js |
| formProblems | 6798 | 36 | — | 0110-giac-2.js |
| formMissing | 6835 | 9 | — | 0110-giac-2.js |
| openForm | 6845 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6968 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7030 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7054 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7104 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7108 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7143 | 7 | — | 0110-giac-2.js |
| showCellPos | 7150 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7155 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7184 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7194 | 1 | — | 0110-giac-2.js |
| buildEquations | 7195 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7229 | 2 | — | 0110-giac-2.js |
| removeEquation | 7231 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7242 | 6 | — | 0110-giac-2.js |
| eqSide | 7249 | 5 | — | 0110-giac-2.js |
| solveExpr | 7254 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7268 | 4 | — | 0110-giac-2.js |
| closeForm | 7272 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7284 | 4 | — | 0110-giac-2.js |
| focusBox | 7291 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7300 | 11 | — | 0110-giac-2.js |
| formEnter | 7314 | 17 | — | 0110-giac-2.js |
| formChanged | 7331 | 68 | — | 0110-giac-2.js |
| revealResult | 7403 | 14 | — | 0110-giac-2.js |
| formInsert | 7418 | 17 | — | 0110-giac-2.js |
| formCalculate | 7435 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7468 | 8 | — | 0110-giac-2.js |
| formRestore | 7476 | 8 | — | 0110-giac-2.js |
| formRemember | 7485 | 19 | — | 0110-giac-2.js |
| keepDraft | 7507 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7512 | 5 | — | 0110-giac-2.js |
| formStep | 7518 | 14 | — | 0110-giac-2.js |
| formClear | 7532 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7543 | 23 | — | 0110-giac-2.js |
| matrixCells | 7567 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7577 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7590 | 8 | — | 0110-giac-2.js |
| tableIn | 7607 | 18 | — | 0110-giac-2.js |
| splitRow | 7625 | 1 | — | 0110-giac-2.js |
| pasteValue | 7641 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7649 | 10 | — | 0110-giac-2.js |
| pastedValues | 7660 | 7 | — | 0110-giac-2.js |
| pastedCells | 7668 | 8 | — | 0110-giac-2.js |
| pasteText | 7678 | 6 | — | 0110-giac-2.js |
| clipApi | 7687 | 1 | — | 0110-giac-2.js |
| clipShow | 7690 | 4 | — | 0110-giac-2.js |
| clipLook | 7694 | 8 | — | 0110-giac-2.js |
| clipPaste | 7702 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7715 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7784 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7793 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7822 | 27 | — | 0110-giac-2.js |
| parseBlock | 7850 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7864 | 21 | — | 0110-giac-2.js |
| formPaste | 7885 | 28 | — | 0110-giac-2.js |
| splitTop | 7915 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7926 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7969 | 9 | — | 0110-giac-2.js |
| hasX | 7984 | 1 | — | 0110-giac-2.js |
| r6 | 7985 | 1 | — | 0110-giac-2.js |
| eqVars | 7986 | 4 | — | 0110-giac-2.js |
| formGraphable | 7990 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8010 | 12 | — | 0110-giac-2.js |
| around | 8022 | 1 | — | 0110-giac-2.js |
| pairText | 8024 | 1 | — | 0110-giac-2.js |
| formGraph | 8025 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8109 | 11 | — | 0120-giac-3.js |
| plotSystem | 8121 | 15 | — | 0120-giac-3.js |
| matrixRows | 8147 | 15 | — | 0120-giac-3.js |
| graphRoute | 8162 | 39 | — | 0120-giac-3.js |
| graphOf | 8201 | 23 | — | 0120-giac-3.js |
| graphLabel | 8225 | 2 | — | 0120-giac-3.js |
| plottable | 8232 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8241 | 1 | — | 0120-giac-3.js |
| beforeClose | 8243 | 4 | — | 0120-giac-3.js |
| selectBox | 8249 | 17 | — | 0120-giac-3.js |
| firstPart | 8268 | 1 | — | 0120-giac-3.js |
| referenceParts | 8282 | 1 | — | 0120-giac-3.js |
| referenceText | 8283 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8284 | 1 | — | 0120-giac-3.js |
| lineRefs | 8286 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8287 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8314 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8336 | 1 | — | 0120-giac-3.js |
| asValue | 8339 | 1 | — | 0120-giac-3.js |
| refsPut | 8341 | 23 | — | 0120-giac-3.js |
| putAns | 8370 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8381 | 1 | — | 0120-giac-3.js |
| isOwnName | 8392 | 1 | — | 0120-giac-3.js |
| ansApart | 8393 | 1 | — | 0120-giac-3.js |
| ansFixed | 8394 | 12 | — | 0120-giac-3.js |
| ansNot | 8406 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8420 | 1 | — | 0120-giac-3.js |
| hasConstant | 8453 | 4 | — | 0120-giac-3.js |
| rowValue | 8458 | 9 | — | 0120-giac-3.js |
| wrapValue | 8472 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8475 | 7 | — | 0120-giac-3.js |
| roundHowText | 8483 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8489 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8495 | 1 | — | 0120-giac-3.js |
| sureZeros | 8500 | 6 | — | 0120-giac-3.js |
| endsOf | 8507 | 4 | — | 0120-giac-3.js |
| farFrom | 8512 | 8 | — | 0120-giac-3.js |
| halfUlp | 8521 | 1 | — | 0120-giac-3.js |
| keptValue | 8529 | 11 | — | 0120-giac-3.js |
| applyUnc | 8542 | 1 | — | 0120-giac-3.js |
| settlePM | 8547 | 1 | — | 0120-giac-3.js |
| settleUnc | 8552 | 24 | — | 0120-giac-3.js |
| pmRight | 8593 | 1 | — | 0120-giac-3.js |
| lossKind | 8594 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8609 | 1 | — | 0120-giac-3.js |
| lossFound | 8613 | 18 | — | 0120-giac-3.js |
| settleLoss | 8633 | 35 | — | 0120-giac-3.js |
| lossPreview | 8670 | 6 | — | 0120-giac-3.js |
| decParts | 8678 | 1 | — | 0120-giac-3.js |
| sigDigits | 8680 | 1 | — | 0120-giac-3.js |
| roundSig | 8682 | 1 | — | 0120-giac-3.js |
| decAgree | 8684 | 1 | — | 0120-giac-3.js |
| curPrecision | 8686 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8690 | 1 | — | 0120-giac-3.js |
| ansBack | 8706 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8724 | 1 | — | 0120-giac-3.js |
| bigGet | 8730 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8733 | 1 | — | 0120-giac-3.js |
| bigTried | 8734 | 1 | — | 0120-giac-3.js |
| hpGet | 8735 | 1 | — | 0120-giac-3.js |
| selUnc | 8739 | 5 | — | 0120-giac-3.js |
| lineUsable | 8745 | 1 | — | 0120-giac-3.js |
| refApprox | 8747 | 7 | — | 0120-giac-3.js |
| refineRefs | 8758 | 36 | — | 0120-giac-3.js |
| askExact | 8804 | 8 | — | 0120-giac-3.js |
| askValue | 8812 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8828 | 23 | — | 0120-giac-3.js |
| knowSure | 8853 | 26 | — | 0120-giac-3.js |
| sureRefs | 8880 | 6 | — | 0120-giac-3.js |
| lineAgain | 8891 | 1 | — | 0120-giac-3.js |
| ungrouped | 8892 | 1 | — | 0120-giac-3.js |
| bigExact | 8893 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8934 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8946 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8952 | 4 | — | 0120-giac-3.js |
| insertResult | 8957 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8996 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9005 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9007 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9013 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9014 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9022 | 1 | — | 0120-giac-3.js |
| renderHistory | 9030 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9069 | 6 | — | 0120-giac-3.js |
| drawOlder | 9075 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9093 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9097 | 12 | — | 0120-giac-3.js |
| historyItem | 9110 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9173 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9199 | 16 | — | 0120-giac-3.js |
| oneItems | 9222 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9223 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9224 | 11 | — | 0120-giac-3.js |
| oneLines | 9235 | 14 | — | 0120-giac-3.js |
| edgeFade | 9251 | 6 | — | 0120-giac-3.js |
| fadeSel | 9261 | 1 | — | 0120-giac-3.js |
| fadesIn | 9262 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9275 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9288 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9319 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9371 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9372 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9380 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9415 | 1 | — | 0120-giac-3.js |
| historyMenu | 9416 | 93 | — | 0120-giac-3.js |
| functionOfX | 9511 | 8 | — | 0120-giac-3.js |
| outerParens | 9520 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9535 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9594 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9604 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9616 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9631 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9636 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9649 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9651 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9664 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9667 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9688 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9694 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9695 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9702 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9732 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9733 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9737 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9755 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9873 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9921 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10112 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10174 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10209 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10230 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11344 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11358 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11361 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11367 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11368 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11385 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11389 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11390 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11402 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11412 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11474 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11514 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11647 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11689 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11696 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11697 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11709 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11710 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11711 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11712 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11718 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11744 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11758 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11765 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11781 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11850 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11892 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11901 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11910 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11919 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11929 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11945 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11953 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11959 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11975 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11980 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11992 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11993 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11995 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11998 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12004 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12017 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12018 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12020 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12027 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12048 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12059 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12070 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12091 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12101 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12111 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12118 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12126 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12127 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12176 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12180 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12190 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12239 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12257 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12258 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12259 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12260 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12263 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12268 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12275 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12278 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12291 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12293 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12304 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12312 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12340 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12342 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12356 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12372 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12406 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12420 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12427 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12428 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12440 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12445 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12607 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12617 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12635 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12644 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12665 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12671 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12692 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12698 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12708 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12723 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12756 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12761 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12800 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12830 | 4 | — | 0150-a-line-of-the.js |
| layers | 12834 | 17 | — | 0150-a-line-of-the.js |
| panel | 12853 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12898 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12973 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13004 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13021 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13072 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13102 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13129 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13134 | 14 | — | 0160-examples.js |
| runStarter | 13148 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13158 | 1 | — | 0160-examples.js |
| useExample | 13300 | 4 | — | 0160-examples.js |
| openExamples | 13304 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13340 | 8 | — | 0170-catalogs.js |
| readCatalog | 13355 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13421 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13429 | 7 | — | 0170-catalogs.js |
| catName | 13477 | 1 | — | 0170-catalogs.js |
| openCatalog | 13647 | 67 | — | 0170-catalogs.js |
| localName | 13719 | 8 | — | 0170-catalogs.js |
| catalogRow | 13727 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13767 | 6 | — | 0170-catalogs.js |
| argSep | 13775 | 1 | — | 0170-catalogs.js |
| syntaxText | 13776 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13787 | 4 | — | 0170-catalogs.js |
| useItem | 13791 | 5 | — | 0170-catalogs.js |
| unitText | 13834 | 5 | — | 0170-catalogs.js |
| loadSugData | 13839 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13846 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13874 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13890 | 15 | — | 0170-catalogs.js |
| unitsIn | 13907 | 14 | — | 0170-catalogs.js |
| unitNote | 13921 | 1 | — | 0170-catalogs.js |
| conversionChips | 13961 | 13 | — | 0170-catalogs.js |
| nameChips | 13976 | 40 | — | 0170-catalogs.js |
| unitCategory | 14017 | 4 | — | 0170-catalogs.js |
| showSuggest | 14021 | 11 | — | 0170-catalogs.js |
| applySuggest | 14033 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14060 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14102 | 62 | — | 0170-catalogs.js |
| argContext | 14170 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14188 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14225 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14257 | 1 | — | 0180-plot.js |
| topParts | 14259 | 12 | — | 0180-plot.js |
| topEquals | 14272 | 9 | — | 0180-plot.js |
| polarText | 14282 | 1 | — | 0180-plot.js |
| lineItems | 14284 | 28 | — | 0180-plot.js |
| equal2dKey | 14316 | 1 | — | 0180-plot.js |
| equal2dFor | 14317 | 9 | — | 0180-plot.js |
| plotItems | 14326 | 7 | — | 0180-plot.js |
| itemDefines | 14336 | 1 | — | 0180-plot.js |
| boxKind | 14351 | 1 | — | 0180-plot.js |
| tRange | 14353 | 1 | — | 0180-plot.js |
| sampleCurve | 14355 | 28 | — | 0180-plot.js |
| marchCells | 14385 | 48 | — | 0180-plot.js |
| gridAxis | 14433 | 1 | — | 0180-plot.js |
| computeImplicit | 14435 | 50 | — | 0180-plot.js |
| implicitWindow | 14486 | 8 | — | 0180-plot.js |
| shownExpr | 14497 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14509 | 1 | — | 0190-sliders.js |
| fkLetters | 14512 | 4 | — | 0190-sliders.js |
| sliderLetters | 14516 | 10 | — | 0190-sliders.js |
| withSliders | 14527 | 4 | — | 0190-sliders.js |
| sliderOf | 14534 | 9 | — | 0190-sliders.js |
| sliderSet | 14543 | 5 | — | 0190-sliders.js |
| sliderValues | 14548 | 5 | — | 0190-sliders.js |
| sliderShown | 14553 | 1 | — | 0190-sliders.js |
| sliderBox | 14556 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14684 | 22 | — | 0190-sliders.js |
| sliderGif | 14708 | 39 | — | 0190-sliders.js |
| frameWithBand | 14748 | 12 | — | 0190-sliders.js |
| closedCurve | 14762 | 6 | — | 0190-sliders.js |
| selfCrossings | 14774 | 35 | — | 0190-sliders.js |
| crossesItself | 14809 | 40 | — | 0190-sliders.js |
| polarCover | 14858 | 42 | — | 0190-sliders.js |
| overlapShare | 14900 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14940 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14971 | 1 | — | 0190-sliders.js |
| curveValue | 14972 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14993 | 23 | — | 0190-sliders.js |
| computeCurves | 15016 | 12 | — | 0190-sliders.js |
| curvesBox | 15029 | 8 | — | 0190-sliders.js |
| drawCurves | 15037 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15057 | 10 | — | 0190-sliders.js |
| openPlot | 15067 | 213 | — | 0190-sliders.js |
| openPlotWith | 15288 | 30 | — | 0190-sliders.js |
| askEngine | 15323 | 4 | — | 0190-sliders.js |
| askNumber | 15332 | 4 | — | 0190-sliders.js |
| askText | 15338 | 1 | — | 0190-sliders.js |
| withoutC | 15342 | 8 | — | 0190-sliders.js |
| applyPending | 15351 | 45 | — | 0190-sliders.js |
| compute | 15396 | 98 | — | 0190-sliders.js |
| autoView | 15494 | 50 | — | 0190-sliders.js |
| ctlRoom | 15545 | 4 | — | 0190-sliders.js |
| withoutRoom | 15550 | 5 | — | 0190-sliders.js |
| gifRoom | 15556 | 5 | — | 0190-sliders.js |
| niceStep | 15561 | 6 | — | 0190-sliders.js |
| fmt | 15568 | 7 | — | 0190-sliders.js |
| gridValues | 15577 | 8 | — | 0190-sliders.js |
| viewOk | 15586 | 4 | — | 0190-sliders.js |
| draw | 15590 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15701 | 27 | — | 0190-sliders.js |
| shortValue | 15730 | 10 | — | 0190-sliders.js |
| zoom | 15740 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15771 | 134 | — | 0190-sliders.js |
| showPoint | 15905 | 22 | — | 0190-sliders.js |
| setItems | 15928 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15960 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16008 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16009 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16014 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16030 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16034 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16035 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16050 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16079 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16093 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16118 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16180 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16186 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16188 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16192 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16204 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16218 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16224 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16233 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16259 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16277 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16301 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16313 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16322 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16325 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16327 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16335 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16355 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16378 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16386 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16388 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16402 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16428 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16430 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16436 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16458 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16460 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16480 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16503 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16509 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16516 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16538 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16569 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16575 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16585 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16617 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16637 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16639 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16649 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16667 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16675 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16682 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16699 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16711 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16724 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16726 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16731 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16737 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16738 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16740 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16741 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16748 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16758 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16766 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16818 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16839 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16844 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16852 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16867 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16899 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16968 | 65 | — | 0230-area.js |
| syncAreaBox | 17034 | 8 | — | 0230-area.js |
| setAreaOpen | 17044 | 11 | — | 0230-area.js |
| revToggled | 17057 | 11 | — | 0230-area.js |
| revFailed | 17076 | 6 | — | 0230-area.js |
| revLit | 17082 | 1 | — | 0230-area.js |
| revTo3d | 17083 | 25 | — | 0230-area.js |
| revHint | 17110 | 13 | — | 0230-area.js |
| revReady | 17125 | 7 | — | 0230-area.js |
| buildShapes | 17136 | 27 | — | 0230-area.js |
| buildShapes2d | 17163 | 1 | — | 0230-area.js |
| drawShape2d | 17166 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17178 | 23 | — | 0230-area.js |
| areaG | 17201 | 1 | — | 0230-area.js |
| areaTyped | 17205 | 1 | — | 0230-area.js |
| areaPairChanged | 17206 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17278 | 16 | — | 0230-area.js |
| findCrossings | 17298 | 44 | — | 0230-area.js |
| crossingsOver | 17345 | 12 | — | 0230-area.js |
| short | 17358 | 1 | — | 0230-area.js |
| splitRoots | 17360 | 8 | — | 0230-area.js |
| computeArea | 17371 | 12 | — | 0230-area.js |
| areaNotDrawn | 17384 | 10 | — | 0230-area.js |
| areaKey | 17395 | 4 | — | 0230-area.js |
| showAreaMode | 17399 | 7 | — | 0230-area.js |
| setAreaMode | 17406 | 11 | — | 0230-area.js |
| revealArea | 17418 | 9 | — | 0230-area.js |
| computeAreaOnly | 17428 | 95 | — | 0230-area.js |
| seriesY | 17525 | 11 | — | 0230-area.js |
| drawArea | 17536 | 88 | — | 0230-area.js |
| fmtK | 17625 | 5 | — | 0230-area.js |
| revState | 17631 | 4 | — | 0230-area.js |
| revUndoable | 17635 | 12 | — | 0230-area.js |
| revRestore | 17647 | 7 | — | 0230-area.js |
| revOpen | 17655 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17674 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17675 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17677 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17682 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17694 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17697 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17710 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17725 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17774 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17781 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17788 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17799 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17822 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17843 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17857 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17867 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17871 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17926 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17928 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18074 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18101 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18192 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18338 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18370 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18383 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18399 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18400 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18402 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18414 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18427 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18434 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18438 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18449 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18655 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18672 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18838 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18856 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18859 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18883 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18903 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18910 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18935 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18948 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19014 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19127 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19162 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19175 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19205 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19227 | 1 | — | 0260-volume.js |
| shapeTo3d | 19229 | 7 | — | 0260-volume.js |
| buildVolume3d | 19236 | 146 | — | 0260-volume.js |
| volumeAuto | 19384 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19396 | 7 | — | 0260-volume.js |
| drawSphere | 19405 | 26 | — | 0260-volume.js |
| clearVolume | 19432 | 8 | — | 0260-volume.js |
| setVolumeShade | 19442 | 15 | — | 0260-volume.js |
| solidNow | 19465 | 7 | — | 0260-volume.js |
| showSolidValues | 19472 | 17 | — | 0260-volume.js |
| solidRefresh | 19490 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19495 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19502 | 30 | — | 0260-volume.js |
| volumeSetup | 19533 | 10 | — | 0260-volume.js |
| realRegion | 19553 | 10 | — | 0260-volume.js |
| findRealRegion | 19563 | 58 | — | 0260-volume.js |
| signChanges | 19622 | 9 | — | 0260-volume.js |
| polar | 19631 | 1 | — | 0260-volume.js |
| regionExpr | 19634 | 6 | — | 0260-volume.js |
| regionNumeric | 19642 | 10 | — | 0260-volume.js |
| regionDigits | 19653 | 1 | — | 0260-volume.js |
| regionExact | 19659 | 1 | — | 0260-volume.js |
| regionIntegral | 19662 | 8 | — | 0260-volume.js |
| aboutValue | 19671 | 1 | — | 0260-volume.js |
| computeVolume | 19674 | 32 | — | 0260-volume.js |
| encOffer | 19709 | 9 | — | 0260-volume.js |
| computeSurface | 19720 | 71 | — | 0260-volume.js |
| encD | 19814 | 1 | — | 0260-volume.js |
| encGrid | 19816 | 5 | — | 0260-volume.js |
| encParts | 19822 | 22 | — | 0260-volume.js |
| encEdge | 19846 | 14 | — | 0260-volume.js |
| nearSimples | 19861 | 12 | — | 0260-volume.js |
| nearSimple | 19873 | 1 | — | 0260-volume.js |
| shiftSq | 19875 | 1 | — | 0260-volume.js |
| encValues | 19877 | 1 | — | 0260-volume.js |
| encRound | 19879 | 39 | — | 0260-volume.js |
| encRect | 19920 | 33 | — | 0260-volume.js |
| encSum | 19955 | 28 | — | 0260-volume.js |
| encNumeric | 19985 | 6 | — | 0260-volume.js |
| encText | 19992 | 12 | — | 0260-volume.js |
| encExpr | 20006 | 13 | — | 0260-volume.js |
| encIntegral | 20021 | 20 | — | 0260-volume.js |
| encRegion | 20044 | 34 | — | 0260-volume.js |
| computeEnclosed | 20079 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20169 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20170 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20183 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20195 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20216 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20218 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20318 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20391 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20408 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20408 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20410 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20418 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20433 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20441 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20447 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20482 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20492 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20504 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20588 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20594 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20603 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20682 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20684 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20693 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20718 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20749 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20815 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20835 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20848 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20859 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20860 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20866 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20924 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20925 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20925 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20926 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20927 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20928 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20929 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20966 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20980 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20981 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20987 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21011 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21020 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21055 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21062 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21065 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21072 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21090 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21097 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21125 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21131 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21132 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21322 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21335 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21385 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21393 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21409 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21443 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21461 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21462 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21469 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21475 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21487 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21492 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21507 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21526 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21547 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21597 | 10 | — | 0290-3d-plot-1.js |
| labText | 21608 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21611 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21612 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21623 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21638 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21643 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21662 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21677 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21706 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21708 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21710 | 1 | — | 0290-3d-plot-1.js |
| digits | 21712 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21722 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21726 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21733 | 29 | — | 0290-3d-plot-1.js |
| digText | 21763 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21772 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21774 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21776 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21780 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21792 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21872 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21881 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21897 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21904 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22077 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22104 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22133 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22154 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22166 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22179 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22192 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22250 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22253 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22282 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22360 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22391 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22432 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22477 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22484 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22490 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22499 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22504 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22510 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22511 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22512 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22516 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22517 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22518 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22526 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22578 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22602 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22659 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22689 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22722 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22746 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22753 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22812 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22819 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23030 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23049 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23092 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23095 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23096 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23098 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23102 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23108 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23223 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23272 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23292 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23427 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23440 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23497 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23618 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23783 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23826 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24027 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24048 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24050 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24061 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24080 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24111 | 1 | — | 0310-3d-plot-3.js |
| pp | 24113 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24116 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24123 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24133 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24140 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24178 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24218 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24226 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24233 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24263 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24265 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24272 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24289 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24303 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24378 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24493 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24563 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24592 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24645 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24670 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24729 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24741 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24993 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24997 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25784 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25797 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25818 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25849 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26069 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26070 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26072 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26081 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26082 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26084 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26087 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26088 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26094 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26105 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26106 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26119 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26152 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26166 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26186 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26209 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26233 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26253 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26270 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26275 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26281 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26295 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26296 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26313 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26339 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26353 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26377 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26390 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26417 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26961 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26967 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26971 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26972 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26973 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26979 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26998 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27056 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27060 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27066 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27074 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27087 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27292 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27349 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27352 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27355 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27356 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27357 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27383 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27390 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27402 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27411 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27431 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27454 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27460 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27464 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27483 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27521 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27565 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27599 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27601 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27602 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27608 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27610 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27622 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27635 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27647 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27658 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27677 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27690 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27712 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27719 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27731 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27736 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27781 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27809 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27824 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27872 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28120 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28145 | 14 | — | 0380-user-definitions.js |
| noteNames | 28160 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28179 | 8 | — | 0380-user-definitions.js |
| noArgument | 28188 | 1 | — | 0380-user-definitions.js |
| savedForm | 28190 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28195 | 30 | — | 0380-user-definitions.js |
| renameDef | 28229 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28240 | 5 | — | 0380-user-definitions.js |
| defsNow | 28278 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28284 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28300 | 1 | — | 0380-user-definitions.js |
| openDefs | 28301 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28456 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28464 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28483 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28511 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28521 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28522 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28531 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28542 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28552 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28596 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28617 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28629 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28642 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28655 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28656 | 28 | — | 0400-history-search-selection.js |
| selKey | 28689 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28690 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28714 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28739 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28747 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28776 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28783 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28797 | 15 | — | 0400-history-search-selection.js |
| selMore | 28812 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28885 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28890 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28902 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28903 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28919 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28928 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28958 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28972 | 7 | — | 0410-memory-keys.js |
| showMemory | 28979 | 12 | — | 0410-memory-keys.js |
| memOp | 28997 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29017 | 1 | — | 0410-memory-keys.js |
| memRecall | 29026 | 3 | — | 0410-memory-keys.js |
| memAdd | 29031 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29101 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29116 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29133 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29138 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29155 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29165 | 5 | — | 0420-what-is-new.js |
| CARDS | 29172 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29180 | 5 | — | 0420-what-is-new.js |
| closeNews | 29187 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29188 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29232 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29255 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29256 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29259 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29270 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29272 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29300 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29306 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29314 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29319 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29328 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29378 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29380 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29396 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29406 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29416 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29424 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29426 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29447 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29469 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29487 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29496 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29513 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29516 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29522 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29531 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29541 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29552 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29577 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29581 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29588 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29609 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29610 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29624 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29630 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29636 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29651 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29755 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29762 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29790 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29796 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29805 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29812 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29819 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29825 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29830 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29835 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29836 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29837 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29846 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29851 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29862 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29869 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29893 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29896 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29913 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29944 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29954 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29959 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29962 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29965 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29969 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29980 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29999 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30221 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30238 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30240 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30248 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30252 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30259 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30268 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30275 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30282 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30305 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30306 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30310 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30322 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30336 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30398 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30431 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30518 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30531 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30568 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30570 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30572 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30575 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30582 | 1 | — | 0440-everyday-calculations.js |
| grown | 30585 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30587 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30666 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30668 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30707 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30714 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30716 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30717 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30719 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30719 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30721 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30723 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30726 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30730 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30730 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30732 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30733 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30734 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30736 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30738 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30751 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30755 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30756 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30760 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30819 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30829 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30839 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30937 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31011 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31060 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31137 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31181 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31191 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31251 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31258 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31260 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31280 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31281 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31282 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31284 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31287 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31288 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31334 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31349 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31353 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31359 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31365 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31412 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31428 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31430 | 5 | — | 0460-statistics-1.js |
| statNum | 31436 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31451 | 5 | — | 0460-statistics-1.js |
| statVal | 31460 | 4 | — | 0460-statistics-1.js |
| statPlain | 31472 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31483 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31495 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31507 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31520 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31527 | 4 | — | 0460-statistics-1.js |
| statMedian | 31537 | 1 | — | 0460-statistics-1.js |
| statSum | 31541 | 5 | — | 0460-statistics-1.js |
| statOne | 31547 | 17 | — | 0460-statistics-1.js |
| allSame | 31567 | 1 | — | 0460-statistics-1.js |
| statLine | 31570 | 17 | — | 0460-statistics-1.js |
| statR2 | 31589 | 10 | — | 0460-statistics-1.js |
| statModels | 31600 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31717 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31731 | 1 | — | 0460-statistics-1.js |
| notePut | 31732 | 1 | — | 0460-statistics-1.js |
| noteSum | 31733 | 1 | — | 0460-statistics-1.js |
| cellPut | 31736 | 1 | — | 0460-statistics-1.js |
| cellSum | 31737 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31738 | 21 | — | 0460-statistics-1.js |
| slipKey | 31787 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31789 | 155 | — | 0460-statistics-1.js |
| importDecode | 31961 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31979 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32000 | 7 | — | 0460-statistics-1.js |
| importParse | 32008 | 33 | — | 0460-statistics-1.js |
| importFailText | 32041 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32055 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32070 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32146 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32170 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32176 | 2 | — | 0460-statistics-1.js |
| noteWord | 32180 | 1 | — | 0460-statistics-1.js |
| noteUses | 32182 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32196 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32886 | 9 | — | 0470-statistics-2.js |
| DISTS | 32896 | 7 | — | 0470-statistics-2.js |
| distCheck | 32905 | 7 | — | 0470-statistics-2.js |
| distPdf | 32913 | 14 | — | 0470-statistics-2.js |
| distMoments | 32948 | 7 | — | 0470-statistics-2.js |
| distRange | 32955 | 8 | — | 0470-statistics-2.js |
| distExpr | 32969 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32984 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33004 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33047 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33075 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33091 | 8 | — | 0470-statistics-2.js |
| tickNum | 33099 | 1 | — | 0470-statistics-2.js |
| binStep | 33103 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33114 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33116 | 1 | — | 0470-statistics-2.js |
| statsNow | 33122 | 1 | — | 0470-statistics-2.js |
| statsWith | 33129 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33141 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33164 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33178 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33932 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33938 | 5 | — | 0470-statistics-2.js |
| unitKind | 33956 | 1 | — | 0470-statistics-2.js |
| convUnits | 33959 | 1 | — | 0470-statistics-2.js |
| unitShort | 33961 | 1 | — | 0470-statistics-2.js |
| unitName | 33963 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33965 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33966 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33968 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33970 | 4 | — | 0470-statistics-2.js |
| plainText | 33980 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33982 | 6 | — | 0470-statistics-2.js |
| currencySign | 33989 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33996 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34002 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34004 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34007 | 1 | — | 0470-statistics-2.js |
| unitParts | 34009 | 13 | — | 0470-statistics-2.js |
| unitWords | 34023 | 1 | — | 0470-statistics-2.js |
| unitFind | 34025 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34047 | 33 | — | 0470-statistics-2.js |
| openConverter | 34082 | 5 | — | 0470-statistics-2.js |
| convertPane | 34094 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34101 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34563 | 6 | — | 0480-tools-1.js |
| toolTexts | 34574 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34587 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34596 | 4 | — | 0480-tools-1.js |
| toolMoment | 34605 | 1 | — | 0480-tools-1.js |
| toolCopy | 34606 | 1 | — | 0480-tools-1.js |
| toolKeep | 34607 | 1 | — | 0480-tools-1.js |
| toolMemo | 34609 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34610 | 1 | — | 0480-tools-1.js |
| itApi | 34611 | 8 | — | 0480-tools-1.js |
| loadCAD | 34620 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34626 | 4 | — | 0480-tools-1.js |
| cadApi | 34630 | 12 | — | 0480-tools-1.js |
| openCAD | 34642 | 4 | — | 0480-tools-1.js |
| pickCad | 34648 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34673 | 8 | — | 0480-tools-1.js |
| cadArrived | 34681 | 26 | — | 0480-tools-1.js |
| loadAR | 34708 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34711 | 4 | — | 0480-tools-1.js |
| arApi | 34717 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34724 | 3 | — | 0480-tools-1.js |
| loadTech | 34730 | 4 | — | 0480-tools-1.js |
| jsonOf | 34734 | 1 | — | 0480-tools-1.js |
| techApi | 34735 | 23 | — | 0480-tools-1.js |
| openTech | 34758 | 3 | — | 0480-tools-1.js |
| openToolLine | 34762 | 1 | — | 0480-tools-1.js |
| itKindOf | 34767 | 17 | — | 0480-tools-1.js |
| itWork | 34784 | 4 | — | 0480-tools-1.js |
| itPreview | 34789 | 8 | — | 0480-tools-1.js |
| itCommit | 34798 | 13 | — | 0480-tools-1.js |
| updateItBand | 34814 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34830 | 3 | — | 0480-tools-1.js |
| useTool | 34833 | 12 | — | 0480-tools-1.js |
| toolRow | 34845 | 5 | — | 0480-tools-1.js |
| openTools | 34851 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34919 | 2 | — | 0480-tools-1.js |
| PV | 34922 | 23 | — | 0480-tools-1.js |
| PHYS | 34947 | 146 | — | 0480-tools-1.js |
| typedSig | 35095 | 8 | — | 0480-tools-1.js |
| sigRound | 35107 | 17 | — | 0480-tools-1.js |
| unitShow | 35125 | 1 | — | 0480-tools-1.js |
| supNum | 35126 | 1 | — | 0480-tools-1.js |
| unitDim | 35129 | 8 | — | 0480-tools-1.js |
| closedExpr | 35140 | 1 | — | 0480-tools-1.js |
| physValue | 35141 | 16 | — | 0480-tools-1.js |
| physParse | 35158 | 6 | — | 0480-tools-1.js |
| physAsk | 35177 | 1 | — | 0480-tools-1.js |
| physGate | 35179 | 21 | — | 0480-tools-1.js |
| physSolve | 35200 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35252 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35449 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35450 | 1 | — | 0480-tools-1.js |
| prRng | 35453 | 5 | — | 0480-tools-1.js |
| prGcd | 35458 | 1 | — | 0480-tools-1.js |
| prQ | 35459 | 1 | — | 0480-tools-1.js |
| prQtext | 35460 | 1 | — | 0480-tools-1.js |
| prPoly | 35463 | 9 | — | 0480-tools-1.js |
| prMake | 35473 | 75 | — | 0480-tools-1.js |
| prSteps | 35549 | 1 | — | 0480-tools-1.js |
| prAsk | 35550 | 6 | — | 0480-tools-1.js |
| prAnswer | 35557 | 8 | — | 0480-tools-1.js |
| prParts | 35566 | 7 | — | 0480-tools-1.js |
| prJudge | 35574 | 23 | — | 0480-tools-1.js |
| prHint | 35598 | 11 | — | 0480-tools-1.js |
| prRedo | 35609 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35610 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35611 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35615 | 2 | — | 0480-tools-1.js |
| prIsIT | 35617 | 1 | — | 0480-tools-1.js |
| prSub | 35618 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35619 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35620 | 76 | — | 0480-tools-1.js |
| prAskIT | 35696 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35722 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35734 | 18 | — | 0480-tools-1.js |
| prHintIT | 35753 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35781 | 32 | — | 0480-tools-1.js |
| itGoName | 35929 | 6 | — | 0490-tools-2.js |
| itGo | 35935 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35940 | 23 | — | 0490-tools-2.js |
| openITIndex | 35963 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35977 | 13 | — | 0490-tools-2.js |
| prPrint | 35990 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36000 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36110 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36194 | 1 | — | 0490-tools-2.js |
| cardOf | 36203 | 1 | — | 0490-tools-2.js |
| levelName | 36204 | 1 | — | 0490-tools-2.js |
| openLearn | 36205 | 31 | — | 0490-tools-2.js |
| cardGraph | 36237 | 37 | — | 0490-tools-2.js |
| cardExample | 36278 | 18 | — | 0490-tools-2.js |
| cardSection | 36296 | 1 | — | 0490-tools-2.js |
| symLearned | 36313 | 1 | — | 0490-tools-2.js |
| symDictInto | 36314 | 25 | — | 0490-tools-2.js |
| symExample | 36343 | 7 | — | 0490-tools-2.js |
| symSlider | 36351 | 28 | — | 0490-tools-2.js |
| openSymCard | 36380 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36407 | 33 | — | 0490-tools-2.js |
| openCard | 36441 | 35 | — | 0490-tools-2.js |
| autoArgs | 36477 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36478 | 27 | — | 0490-tools-2.js |
| keyWhere | 36509 | 8 | — | 0490-tools-2.js |
| howShown | 36517 | 1 | — | 0490-tools-2.js |
| howGo | 36518 | 1 | — | 0490-tools-2.js |
| howRow | 36519 | 9 | — | 0490-tools-2.js |
| cardForLine | 36529 | 24 | — | 0490-tools-2.js |
| cardKeys | 36554 | 1 | — | 0490-tools-2.js |
| cardHow | 36559 | 7 | — | 0490-tools-2.js |
| lsE | 36567 | 1 | — | 0490-tools-2.js |
| lsS | 36568 | 1 | — | 0490-tools-2.js |
| ownText | 36570 | 1 | — | 0490-tools-2.js |
| lessonFill | 36581 | 10 | — | 0490-tools-2.js |
| prHow | 36593 | 1 | — | 0490-tools-2.js |
| unitSheet | 36596 | 10 | — | 0490-tools-2.js |
| newestLine | 36609 | 1 | — | 0490-tools-2.js |
| openToolId | 36610 | 1 | — | 0490-tools-2.js |
| open3dTry | 36619 | 7 | — | 0490-tools-2.js |
| needLine | 36626 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36627 | 36 | — | 0490-tools-2.js |
| openAppCard | 36663 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36682 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36687 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36695 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36707 | 8 | — | 0500-lists.js |
| openLists | 36715 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36739 | 2 | — | 0510-result-actions.js |
| copyActs | 36741 | 1 | — | 0510-result-actions.js |
| valueSheet | 36742 | 6 | — | 0510-result-actions.js |
| resultSheet | 36756 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36769 | 7 | — | 0510-result-actions.js |
| keepResult | 36784 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36794 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36970 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37178 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37220 | 1 | — | 0520-settings.js |
| updateChips | 37221 | 12 | — | 0520-settings.js |
| fitBar | 37241 | 6 | — | 0520-settings.js |
| fitEntry | 37266 | 28 | — | 0520-settings.js |
| fieldInSight | 37296 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37306 | 10 | — | 0520-settings.js |
| precisionOther | 37317 | 6 | — | 0520-settings.js |
| cycle | 37323 | 7 | — | 0520-settings.js |
| quickNow | 37334 | 1 | — | 0520-settings.js |
| quickSheet | 37335 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37357 | 6 | — | 0520-settings.js |
| saveSettings | 37368 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37386 | 5 | — | 0530-about.js |
| shareApp | 37392 | 6 | — | 0530-about.js |
| sendFeedback | 37400 | 9 | — | 0530-about.js |
| openAbout | 37409 | 53 | — | 0530-about.js |
| loadLicenses | 37463 | 10 | — | 0530-about.js |
| openLicenses | 37473 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37502 | 1 | — | 0540-pro.js |
| proPrompt | 37508 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37545 | 5 | — | 0540-pro.js |
| openTerms | 37553 | 1 | — | 0540-pro.js |
| cautionLine | 37559 | 4 | — | 0540-pro.js |
| joinSentences | 37564 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37569 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37581 | 1 | — | 0540-pro.js |
| PRO_LINE | 37583 | 24 | — | 0540-pro.js |
| PRO_INFO | 37608 | 32 | — | 0540-pro.js |
| proFeatures | 37644 | 7 | — | 0540-pro.js |
| proIco | 37674 | 6 | — | 0540-pro.js |
| freeFeatures | 37681 | 6 | — | 0540-pro.js |
| openPro | 37687 | 7 | — | 0540-pro.js |
| proStrip | 37698 | 18 | — | 0540-pro.js |
| fillPro | 37716 | 78 | — | 0540-pro.js |
| buyPro | 37794 | 4 | — | 0540-pro.js |
| restorePro | 37798 | 5 | — | 0540-pro.js |
| proChanged | 37804 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37820 | 30 | — | 0550-export.js |
| plainNumber | 37855 | 4 | — | 0550-export.js |
| clearHistImport | 37867 | 4 | histImport | 0550-export.js |
| importHistory | 37871 | 6 | histImport | 0550-export.js |
| csvContext | 37892 | 6 | — | 0550-export.js |
| readContext | 37898 | 13 | — | 0550-export.js |
| mapSnapshot | 37911 | 1 | — | 0550-export.js |
| fitFormOk | 37916 | 1 | — | 0550-export.js |
| histArith | 37917 | 1 | — | 0550-export.js |
| histValueOk | 37918 | 1 | — | 0550-export.js |
| saysExact | 37921 | 1 | — | 0550-export.js |
| keptValueOk | 37922 | 1 | — | 0550-export.js |
| histDec | 37930 | 1 | — | 0550-export.js |
| histKindCell | 37938 | 1 | — | 0550-export.js |
| histValueCell | 37946 | 1 | — | 0550-export.js |
| histSolFits | 37949 | 9 | — | 0550-export.js |
| histValueFits | 37961 | 21 | — | 0550-export.js |
| histToolFromFile | 37986 | 15 | — | 0550-export.js |
| exprForm | 38005 | 1 | — | 0550-export.js |
| histKeyExpr | 38006 | 1 | — | 0550-export.js |
| histFromComma | 38008 | 7 | — | 0550-export.js |
| histFromFile | 38019 | 6 | — | 0550-export.js |
| histExprFromFile | 38028 | 4 | — | 0550-export.js |
| histMinute | 38034 | 1 | — | 0550-export.js |
| histFileSame | 38047 | 23 | — | 0550-export.js |
| histAnswerKey | 38073 | 6 | — | 0550-export.js |
| histSameLine | 38082 | 2 | — | 0550-export.js |
| renumberRead | 38088 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38103 | 6 | — | 0550-export.js |
| parseHistoryFile | 38110 | 98 | — | 0550-export.js |
| histCsvKey | 38233 | 1 | — | 0550-export.js |
| readHistoryFile | 38242 | 85 | histPinned | 0550-export.js |
| historyFileText | 38331 | 1 | — | 0550-export.js |
| exportHistory | 38334 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38358 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38363 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38371 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38381 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38387 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38396 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38414 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38444 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38467 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38479 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38490 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38528 | 7 | — | 0570-back-pause.js |
| resetKeys | 38539 | 5 | — | 0570-back-pause.js |
| resetSheet | 38544 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38569 | 12 | — | 0570-back-pause.js |
| undoReady | 38583 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38587 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38589 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38592 | 7 | — | 0570-back-pause.js |
| resetAll | 38599 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38629 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38638 | 23 | — | 0570-back-pause.js |
| defsOf | 38661 | 1 | — | 0570-back-pause.js |
| namesGone | 38663 | 10 | — | 0570-back-pause.js |
| putBackLater | 38676 | 7 | — | 0570-back-pause.js |
| lostSheet | 38685 | 10 | — | 0570-back-pause.js |
| resetUndo | 38695 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38756 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38765 | 4 | — | 0570-back-pause.js |
| plainObj | 38769 | 1 | — | 0570-back-pause.js |
| keptInner | 38771 | 1 | — | 0570-back-pause.js |
| nameOk | 38773 | 1 | — | 0570-back-pause.js |
| textOk | 38774 | 1 | — | 0570-back-pause.js |
| defVarOk | 38775 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38776 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38779 | 2 | — | 0570-back-pause.js |
| backupValue | 38782 | 57 | — | 0570-back-pause.js |
| backupCheck | 38842 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38891 | 4 | — | 0570-back-pause.js |
| utf8Size | 38916 | 10 | — | 0570-back-pause.js |
| megabytes | 38926 | 1 | — | 0570-back-pause.js |
| groupedInt | 38927 | 1 | — | 0570-back-pause.js |
| backupOver | 38929 | 35 | — | 0570-back-pause.js |
| backupData | 38965 | 24 | — | 0570-back-pause.js |
| backupExport | 38989 | 31 | — | 0570-back-pause.js |
| backupSaved | 39021 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39035 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39053 | 13 | — | 0570-back-pause.js |
| backupArrived | 39067 | 7 | — | 0570-back-pause.js |
| backupSheet | 39075 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39105 | 1 | — | 0570-back-pause.js |
| defineEach | 39107 | 13 | — | 0570-back-pause.js |
| backupApply | 39120 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39171 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39172 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39205 | 3 | — | 0580-boot.js |
| activeSkin | 39208 | 1 | — | 0580-boot.js |
| skinFace | 39210 | 6 | — | 0580-boot.js |
| openSettingAt | 39217 | 8 | — | 0580-boot.js |
| openThemes | 39226 | 5 | — | 0580-boot.js |
| closeSkinTip | 39236 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39237 | 21 | skinTip | 0580-boot.js |
| tellBars | 39261 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39271 | 7 | — | 0580-boot.js |
| addKeyHint | 39279 | 4 | — | 0580-boot.js |
| syncKeyHints | 39283 | 6 | — | 0580-boot.js |
| fitKeyHints | 39291 | 13 | — | 0580-boot.js |
| applyTheme | 39305 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39336 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39361 | 19 | — | 0580-boot.js |
| chooseLanguage | 39383 | 5 | — | 0580-boot.js |
| langAutoLabel | 39389 | 5 | — | 0580-boot.js |
| langAutoNote | 39394 | 1 | — | 0580-boot.js |
| setLanguage | 39395 | 27 | — | 0580-boot.js |
| laterScript | 39451 | 23 | — | 0580-boot.js |
| holdTaps | 39476 | 18 | — | 0580-boot.js |
| readKatex | 39495 | 19 | — | 0580-boot.js |
| wordsMoved | 39518 | 7 | — | 0580-boot.js |
| afterStart | 39525 | 1 | — | 0580-boot.js |
| boot | 39526 | 34 | — | 0580-boot.js |
| startEngine | 39562 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39564 | 46 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39610 | 7 | — | 0580-boot.js |
