# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,643、ページの関数の一番上の関数 1,819、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24990 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33189 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32207 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26410 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5927 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34112 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24734 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27865 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29992 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15060 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36981 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18442 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27080 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23819 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9914 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21125 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35263 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22812 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21897 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18665 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12438 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23611 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31800 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28294 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19229 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34958 | 146 | tools | 0480-tools-1.js |
| revShells | 17921 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18185 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5223 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15764 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12608 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1933 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2928 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1754 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11656 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1940 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2433 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28475 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9022 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2895 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28588 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32079 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1937 | 61 | 2 | keepLine, releaseKept |
| histSel | 1914 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1942 | 8 | 2 | liveCell, liveCellOff |
| page | 2224 | 8 | 2 | setPage, settingsChanged |
| sugData | 13800 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1916 | 5 | 2 | memAdd, memOp |
| backupTip | 39181 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1914 | 4 | 2 | closeNews, showNews |
| fromBand | 1943 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5849 | 4 | 2 | commit, commitWork |
| stopping | 5849 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39246 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1914 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1942 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2013 | 2 | 2 | autoFold, foldKeys |
| refitT | 903 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 989 | 1 | 2 | openSettings, saveSettings |
| livePending | 1941 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3713 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5849 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13121 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13800 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37875 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38489 | 1 | 2 | fileSaved, saveText |
| S | 952 | 81 | 1 | openSettings |
| NF | 1021 | 46 | 1 | applyNumFmt |
| commaMode | 1021 | 31 | 1 | applyNumFmt |
| engineReady | 3713 | 13 | 1 | tryEngine |
| ansNos | 1772 | 10 | 1 | setAnsNos |
| PRO | 1312 | 6 | 1 | proChanged |
| dualKeys | 2433 | 6 | 1 | applyDualKeys |
| keysFolded | 2477 | 6 | 1 | foldKeys |
| rpnKeys | 2388 | 5 | 1 | buildKeypad |
| histTouching | 1956 | 4 | 1 | histTouchEnd |
| digitsSeen | 29408 | 4 | 1 | digitsMark |
| histReveal | 1946 | 3 | 1 | revealHistLine |
| pinch | 2073 | 3 | 1 | bindPinch |
| engineName | 37387 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1941 | 2 | 1 | showPreview |
| progEl | 2605 | 2 | 1 | progBand |
| rpnEl | 2805 | 2 | 1 | rpnPaint |
| previewTimer | 3713 | 2 | 1 | exprChanged |
| busyTimer | 5849 | 2 | 1 | commitWork |
| flashTimer | 6220 | 2 | 1 | flashRecorded |
| iRad | 16175 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3624 | 54 | — | 0090-elements-2.js |
| stopped | 3679 | 1 | — | 0090-elements-2.js |
| partOnly | 3681 | 14 | — | 0090-elements-2.js |
| leftOver | 3696 | 4 | — | 0090-elements-2.js |
| normalizeField | 3703 | 7 | — | 0090-elements-2.js |
| draftNow | 3715 | 1 | — | 0090-elements-2.js |
| noteField | 3720 | 9 | — | 0090-elements-2.js |
| stepField | 3729 | 13 | — | 0090-elements-2.js |
| syncTyping | 3765 | 1 | — | 0090-elements-2.js |
| exprChanged | 3766 | 21 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3789 | 1 | — | 0090-elements-2.js |
| asRead | 3790 | 1 | — | 0090-elements-2.js |
| treeProblem | 3798 | 28 | — | 0090-elements-2.js |
| isOpen | 3827 | 1 | — | 0090-elements-2.js |
| updateMathView | 3831 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3864 | 9 | — | 0090-elements-2.js |
| mathMarks | 3876 | 9 | — | 0090-elements-2.js |
| naturalSource | 3891 | 8 | — | 0090-elements-2.js |
| revealAt | 3899 | 10 | — | 0090-elements-2.js |
| revealIn | 3910 | 5 | — | 0090-elements-2.js |
| inputNotes | 3961 | 72 | — | 0090-elements-2.js |
| withNotes | 4035 | 10 | — | 0090-elements-2.js |
| previewFor | 4047 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4072 | 9 | — | 0090-elements-2.js |
| previewRefs | 4084 | 9 | — | 0090-elements-2.js |
| stopPreview | 4095 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4096 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4135 | 17 | — | 0090-elements-2.js |
| resultOf | 4154 | 1 | — | 0090-elements-2.js |
| shownText | 4155 | 6 | — | 0090-elements-2.js |
| displayResult | 4161 | 7 | — | 0090-elements-2.js |
| typedAgain | 4172 | 5 | — | 0090-elements-2.js |
| copyResultText | 4177 | 5 | — | 0090-elements-2.js |
| latexOf | 4185 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4219 | 20 | — | 0090-elements-2.js |
| ungroupText | 4241 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4247 | 4 | — | 0090-elements-2.js |
| resultText | 4251 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4262 | 40 | — | 0090-elements-2.js |
| supText | 4315 | 1 | — | 0090-elements-2.js |
| topApprox | 4317 | 13 | — | 0090-elements-2.js |
| answerWords | 4333 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4341 | 1 | — | 0090-elements-2.js |
| solved | 4342 | 1 | — | 0090-elements-2.js |
| resultLines | 4351 | 7 | — | 0090-elements-2.js |
| hasUnits | 4359 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4367 | 7 | — | 0090-elements-2.js |
| numberNodes | 4377 | 41 | — | 0090-elements-2.js |
| plainInto | 4419 | 14 | — | 0090-elements-2.js |
| groupText | 4439 | 14 | — | 0090-elements-2.js |
| mathWords | 4457 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4521 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4552 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4589 | 13 | — | 0090-elements-2.js |
| showResult | 4602 | 20 | — | 0090-elements-2.js |
| showReply | 4622 | 1 | — | 0090-elements-2.js |
| fitLines | 4625 | 34 | — | 0090-elements-2.js |
| isMathWord | 4662 | 1 | — | 0090-elements-2.js |
| mathResult | 4665 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4880 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4881 | 6 | — | 0090-elements-2.js |
| argName | 4967 | 8 | — | 0090-elements-2.js |
| argNames | 4975 | 1 | — | 0090-elements-2.js |
| kindText | 4976 | 7 | — | 0090-elements-2.js |
| localMessage | 4985 | 16 | — | 0090-elements-2.js |
| sayable | 5009 | 1 | — | 0090-elements-2.js |
| POLE | 5010 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5011 | 1 | — | 0090-elements-2.js |
| typedCall | 5013 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5017 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5028 | 1 | — | 0100-giac-1.js |
| casKind | 5032 | 4 | — | 0100-giac-1.js |
| lateReply | 5036 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5038 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5051 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5052 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5062 | 7 | — | 0100-giac-1.js |
| casHint | 5070 | 13 | — | 0100-giac-1.js |
| casLoad | 5086 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5090 | 9 | — | 0100-giac-1.js |
| casFailText | 5101 | 1 | — | 0100-giac-1.js |
| casPlain | 5108 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5109 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5114 | 6 | — | 0100-giac-1.js |
| casChecks | 5123 | 1 | — | 0100-giac-1.js |
| casSame | 5124 | 1 | — | 0100-giac-1.js |
| casClose | 5124 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5125 | 1 | — | 0100-giac-1.js |
| casCheck | 5125 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5132 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5162 | 21 | — | 0100-giac-1.js |
| casAngled | 5188 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5194 | 16 | — | 0100-giac-1.js |
| casSigned | 5213 | 9 | — | 0100-giac-1.js |
| casTry | 5223 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5371 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5394 | 65 | — | 0100-giac-1.js |
| whyNone | 5460 | 6 | — | 0100-giac-1.js |
| topArgs | 5467 | 10 | — | 0100-giac-1.js |
| orderNote | 5479 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5482 | 1 | — | 0100-giac-1.js |
| engineForm | 5483 | 1 | — | 0100-giac-1.js |
| exactAgain | 5494 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5505 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5543 | 15 | — | 0100-giac-1.js |
| quantityName | 5558 | 1 | — | 0100-giac-1.js |
| dimText | 5560 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5572 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5582 | 11 | — | 0100-giac-1.js |
| targetOf | 5594 | 19 | — | 0100-giac-1.js |
| dimSum | 5614 | 1 | — | 0100-giac-1.js |
| powersOf | 5615 | 1 | — | 0100-giac-1.js |
| sourceOf | 5617 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5636 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5637 | 1 | — | 0100-giac-1.js |
| otherKind | 5638 | 1 | — | 0100-giac-1.js |
| nearKind | 5641 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5699 | 25 | — | 0100-giac-1.js |
| showPreview | 5732 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5744 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5745 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5746 | 39 | — | 0100-giac-1.js |
| inchHint | 5788 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5802 | 1 | — | 0100-giac-1.js |
| symbolNote | 5805 | 21 | — | 0100-giac-1.js |
| inNote | 5827 | 4 | — | 0100-giac-1.js |
| inchNote | 5831 | 10 | — | 0100-giac-1.js |
| cutMessage | 5842 | 6 | — | 0100-giac-1.js |
| STARTING | 5849 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5864 | 1 | — | 0100-giac-1.js |
| fieldStep | 5865 | 1 | — | 0100-giac-1.js |
| later | 5866 | 1 | — | 0100-giac-1.js |
| waits | 5867 | 1 | — | 0100-giac-1.js |
| commit | 5888 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5907 | 5 | — | 0100-giac-1.js |
| unanswered | 5914 | 7 | — | 0100-giac-1.js |
| exactCame | 5924 | 3 | — | 0100-giac-1.js |
| commitWork | 5927 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6212 | 1 | — | 0100-giac-1.js |
| keptStale | 6213 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6217 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6221 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6232 | 11 | — | 0100-giac-1.js |
| keepLine | 6243 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6284 | 20 | — | 0100-giac-1.js |
| releaseKept | 6306 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6338 | 1 | — | 0100-giac-1.js |
| keptCut | 6345 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6396 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6421 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6454 | 16 | — | 0100-giac-1.js |
| definitionKept | 6472 | 23 | — | 0100-giac-1.js |
| definitionMade | 6495 | 11 | — | 0100-giac-1.js |
| setInput | 6506 | 12 | — | 0100-giac-1.js |
| hasAns | 6524 | 1 | — | 0110-giac-2.js |
| ansResolved | 6525 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6546 | 7 | — | 0110-giac-2.js |
| announce | 6578 | 7 | — | 0110-giac-2.js |
| formBoxes | 6611 | 1 | — | 0110-giac-2.js |
| cfRow | 6613 | 1 | — | 0110-giac-2.js |
| cfCol | 6614 | 1 | — | 0110-giac-2.js |
| cfOp | 6615 | 1 | — | 0110-giac-2.js |
| cfBig | 6616 | 1 | — | 0110-giac-2.js |
| cfT | 6617 | 1 | — | 0110-giac-2.js |
| cfLbl | 6618 | 1 | — | 0110-giac-2.js |
| textWidth | 6718 | 1 | — | 0110-giac-2.js |
| cfTeX | 6720 | 1 | — | 0110-giac-2.js |
| renderTeX | 6721 | 4 | — | 0110-giac-2.js |
| scanBox | 6729 | 11 | — | 0110-giac-2.js |
| boxText | 6741 | 5 | — | 0110-giac-2.js |
| asUnknown | 6749 | 5 | — | 0110-giac-2.js |
| formUnknown | 6757 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6759 | 9 | — | 0110-giac-2.js |
| formVar | 6769 | 5 | — | 0110-giac-2.js |
| formValue | 6774 | 10 | — | 0110-giac-2.js |
| eqNames | 6785 | 4 | — | 0110-giac-2.js |
| countEq | 6789 | 1 | — | 0110-giac-2.js |
| formProblems | 6791 | 36 | — | 0110-giac-2.js |
| formMissing | 6828 | 9 | — | 0110-giac-2.js |
| openForm | 6838 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6961 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7023 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7047 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7097 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7101 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7136 | 7 | — | 0110-giac-2.js |
| showCellPos | 7143 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7148 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7177 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7187 | 1 | — | 0110-giac-2.js |
| buildEquations | 7188 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7222 | 2 | — | 0110-giac-2.js |
| removeEquation | 7224 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7235 | 6 | — | 0110-giac-2.js |
| eqSide | 7242 | 5 | — | 0110-giac-2.js |
| solveExpr | 7247 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7261 | 4 | — | 0110-giac-2.js |
| closeForm | 7265 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7277 | 4 | — | 0110-giac-2.js |
| focusBox | 7284 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7293 | 11 | — | 0110-giac-2.js |
| formEnter | 7307 | 17 | — | 0110-giac-2.js |
| formChanged | 7324 | 68 | — | 0110-giac-2.js |
| revealResult | 7396 | 14 | — | 0110-giac-2.js |
| formInsert | 7411 | 17 | — | 0110-giac-2.js |
| formCalculate | 7428 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7461 | 8 | — | 0110-giac-2.js |
| formRestore | 7469 | 8 | — | 0110-giac-2.js |
| formRemember | 7478 | 19 | — | 0110-giac-2.js |
| keepDraft | 7500 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7505 | 5 | — | 0110-giac-2.js |
| formStep | 7511 | 14 | — | 0110-giac-2.js |
| formClear | 7525 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7536 | 23 | — | 0110-giac-2.js |
| matrixCells | 7560 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7570 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7583 | 8 | — | 0110-giac-2.js |
| tableIn | 7600 | 18 | — | 0110-giac-2.js |
| splitRow | 7618 | 1 | — | 0110-giac-2.js |
| pasteValue | 7634 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7642 | 10 | — | 0110-giac-2.js |
| pastedValues | 7653 | 7 | — | 0110-giac-2.js |
| pastedCells | 7661 | 8 | — | 0110-giac-2.js |
| pasteText | 7671 | 6 | — | 0110-giac-2.js |
| clipApi | 7680 | 1 | — | 0110-giac-2.js |
| clipShow | 7683 | 4 | — | 0110-giac-2.js |
| clipLook | 7687 | 8 | — | 0110-giac-2.js |
| clipPaste | 7695 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7708 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7777 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7786 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7815 | 27 | — | 0110-giac-2.js |
| parseBlock | 7843 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7857 | 21 | — | 0110-giac-2.js |
| formPaste | 7878 | 28 | — | 0110-giac-2.js |
| splitTop | 7908 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7919 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7962 | 9 | — | 0110-giac-2.js |
| hasX | 7977 | 1 | — | 0110-giac-2.js |
| r6 | 7978 | 1 | — | 0110-giac-2.js |
| eqVars | 7979 | 4 | — | 0110-giac-2.js |
| formGraphable | 7983 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8003 | 12 | — | 0110-giac-2.js |
| around | 8015 | 1 | — | 0110-giac-2.js |
| pairText | 8017 | 1 | — | 0110-giac-2.js |
| formGraph | 8018 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8102 | 11 | — | 0120-giac-3.js |
| plotSystem | 8114 | 15 | — | 0120-giac-3.js |
| matrixRows | 8140 | 15 | — | 0120-giac-3.js |
| graphRoute | 8155 | 39 | — | 0120-giac-3.js |
| graphOf | 8194 | 23 | — | 0120-giac-3.js |
| graphLabel | 8218 | 2 | — | 0120-giac-3.js |
| plottable | 8225 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8234 | 1 | — | 0120-giac-3.js |
| beforeClose | 8236 | 4 | — | 0120-giac-3.js |
| selectBox | 8242 | 17 | — | 0120-giac-3.js |
| firstPart | 8261 | 1 | — | 0120-giac-3.js |
| referenceParts | 8275 | 1 | — | 0120-giac-3.js |
| referenceText | 8276 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8277 | 1 | — | 0120-giac-3.js |
| lineRefs | 8279 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8280 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8307 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8329 | 1 | — | 0120-giac-3.js |
| asValue | 8332 | 1 | — | 0120-giac-3.js |
| refsPut | 8334 | 23 | — | 0120-giac-3.js |
| putAns | 8363 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8374 | 1 | — | 0120-giac-3.js |
| isOwnName | 8385 | 1 | — | 0120-giac-3.js |
| ansApart | 8386 | 1 | — | 0120-giac-3.js |
| ansFixed | 8387 | 12 | — | 0120-giac-3.js |
| ansNot | 8399 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8413 | 1 | — | 0120-giac-3.js |
| hasConstant | 8446 | 4 | — | 0120-giac-3.js |
| rowValue | 8451 | 9 | — | 0120-giac-3.js |
| wrapValue | 8465 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8468 | 7 | — | 0120-giac-3.js |
| roundHowText | 8476 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8482 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8488 | 1 | — | 0120-giac-3.js |
| sureZeros | 8493 | 6 | — | 0120-giac-3.js |
| endsOf | 8500 | 4 | — | 0120-giac-3.js |
| farFrom | 8505 | 8 | — | 0120-giac-3.js |
| halfUlp | 8514 | 1 | — | 0120-giac-3.js |
| keptValue | 8522 | 11 | — | 0120-giac-3.js |
| applyUnc | 8535 | 1 | — | 0120-giac-3.js |
| settlePM | 8540 | 1 | — | 0120-giac-3.js |
| settleUnc | 8545 | 24 | — | 0120-giac-3.js |
| pmRight | 8586 | 1 | — | 0120-giac-3.js |
| lossKind | 8587 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8602 | 1 | — | 0120-giac-3.js |
| lossFound | 8606 | 18 | — | 0120-giac-3.js |
| settleLoss | 8626 | 35 | — | 0120-giac-3.js |
| lossPreview | 8663 | 6 | — | 0120-giac-3.js |
| decParts | 8671 | 1 | — | 0120-giac-3.js |
| sigDigits | 8673 | 1 | — | 0120-giac-3.js |
| roundSig | 8675 | 1 | — | 0120-giac-3.js |
| decAgree | 8677 | 1 | — | 0120-giac-3.js |
| curPrecision | 8679 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8683 | 1 | — | 0120-giac-3.js |
| ansBack | 8699 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8717 | 1 | — | 0120-giac-3.js |
| bigGet | 8723 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8726 | 1 | — | 0120-giac-3.js |
| bigTried | 8727 | 1 | — | 0120-giac-3.js |
| hpGet | 8728 | 1 | — | 0120-giac-3.js |
| selUnc | 8732 | 5 | — | 0120-giac-3.js |
| lineUsable | 8738 | 1 | — | 0120-giac-3.js |
| refApprox | 8740 | 7 | — | 0120-giac-3.js |
| refineRefs | 8751 | 36 | — | 0120-giac-3.js |
| askExact | 8797 | 8 | — | 0120-giac-3.js |
| askValue | 8805 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8821 | 23 | — | 0120-giac-3.js |
| knowSure | 8846 | 26 | — | 0120-giac-3.js |
| sureRefs | 8873 | 6 | — | 0120-giac-3.js |
| lineAgain | 8884 | 1 | — | 0120-giac-3.js |
| ungrouped | 8885 | 1 | — | 0120-giac-3.js |
| bigExact | 8886 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8927 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8939 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8945 | 4 | — | 0120-giac-3.js |
| insertResult | 8950 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8989 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8998 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9000 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9006 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9007 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9015 | 1 | — | 0120-giac-3.js |
| renderHistory | 9023 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9062 | 6 | — | 0120-giac-3.js |
| drawOlder | 9068 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9086 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9090 | 12 | — | 0120-giac-3.js |
| historyItem | 9103 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9166 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9192 | 16 | — | 0120-giac-3.js |
| oneItems | 9215 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9216 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9217 | 11 | — | 0120-giac-3.js |
| oneLines | 9228 | 14 | — | 0120-giac-3.js |
| edgeFade | 9244 | 6 | — | 0120-giac-3.js |
| fadeSel | 9254 | 1 | — | 0120-giac-3.js |
| fadesIn | 9255 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9268 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9281 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9312 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9364 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9365 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9373 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9408 | 1 | — | 0120-giac-3.js |
| historyMenu | 9409 | 93 | — | 0120-giac-3.js |
| functionOfX | 9504 | 8 | — | 0120-giac-3.js |
| outerParens | 9513 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9528 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9587 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9597 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9609 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9624 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9629 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9642 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9644 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9657 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9660 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9681 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9687 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9688 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9695 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9725 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9726 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9730 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9748 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9866 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9914 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10105 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10167 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10202 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10223 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11337 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11351 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11354 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11360 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11361 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11378 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11382 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11383 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11395 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11405 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11467 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11507 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11640 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11682 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11689 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11690 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11702 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11703 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11704 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11705 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11711 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11737 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11751 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11758 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11774 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11843 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11885 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11894 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11903 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11912 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11922 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11938 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11946 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11952 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11968 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11973 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11985 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11986 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11988 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11991 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11997 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12010 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12011 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12013 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12020 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12041 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12052 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12063 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12084 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12094 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12104 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12111 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12119 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12120 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12169 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12173 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12183 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12232 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12250 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12251 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12252 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12253 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12256 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12261 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12268 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12271 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12284 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12286 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12297 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12305 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12333 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12335 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12349 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12365 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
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
| remapRefsOutside | 12793 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12823 | 4 | — | 0150-a-line-of-the.js |
| layers | 12827 | 17 | — | 0150-a-line-of-the.js |
| panel | 12846 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12891 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12966 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12997 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13014 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13065 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13095 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13122 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13127 | 14 | — | 0160-examples.js |
| runStarter | 13141 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13151 | 1 | — | 0160-examples.js |
| useExample | 13293 | 4 | — | 0160-examples.js |
| openExamples | 13297 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13333 | 8 | — | 0170-catalogs.js |
| readCatalog | 13348 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13414 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13422 | 7 | — | 0170-catalogs.js |
| catName | 13470 | 1 | — | 0170-catalogs.js |
| openCatalog | 13640 | 67 | — | 0170-catalogs.js |
| localName | 13712 | 8 | — | 0170-catalogs.js |
| catalogRow | 13720 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13760 | 6 | — | 0170-catalogs.js |
| argSep | 13768 | 1 | — | 0170-catalogs.js |
| syntaxText | 13769 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13780 | 4 | — | 0170-catalogs.js |
| useItem | 13784 | 5 | — | 0170-catalogs.js |
| unitText | 13827 | 5 | — | 0170-catalogs.js |
| loadSugData | 13832 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13839 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13867 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13883 | 15 | — | 0170-catalogs.js |
| unitsIn | 13900 | 14 | — | 0170-catalogs.js |
| unitNote | 13914 | 1 | — | 0170-catalogs.js |
| conversionChips | 13954 | 13 | — | 0170-catalogs.js |
| nameChips | 13969 | 40 | — | 0170-catalogs.js |
| unitCategory | 14010 | 4 | — | 0170-catalogs.js |
| showSuggest | 14014 | 11 | — | 0170-catalogs.js |
| applySuggest | 14026 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14053 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14095 | 62 | — | 0170-catalogs.js |
| argContext | 14163 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14181 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14218 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14250 | 1 | — | 0180-plot.js |
| topParts | 14252 | 12 | — | 0180-plot.js |
| topEquals | 14265 | 9 | — | 0180-plot.js |
| polarText | 14275 | 1 | — | 0180-plot.js |
| lineItems | 14277 | 28 | — | 0180-plot.js |
| equal2dKey | 14309 | 1 | — | 0180-plot.js |
| equal2dFor | 14310 | 9 | — | 0180-plot.js |
| plotItems | 14319 | 7 | — | 0180-plot.js |
| itemDefines | 14329 | 1 | — | 0180-plot.js |
| boxKind | 14344 | 1 | — | 0180-plot.js |
| tRange | 14346 | 1 | — | 0180-plot.js |
| sampleCurve | 14348 | 28 | — | 0180-plot.js |
| marchCells | 14378 | 48 | — | 0180-plot.js |
| gridAxis | 14426 | 1 | — | 0180-plot.js |
| computeImplicit | 14428 | 50 | — | 0180-plot.js |
| implicitWindow | 14479 | 8 | — | 0180-plot.js |
| shownExpr | 14490 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14502 | 1 | — | 0190-sliders.js |
| fkLetters | 14505 | 4 | — | 0190-sliders.js |
| sliderLetters | 14509 | 10 | — | 0190-sliders.js |
| withSliders | 14520 | 4 | — | 0190-sliders.js |
| sliderOf | 14527 | 9 | — | 0190-sliders.js |
| sliderSet | 14536 | 5 | — | 0190-sliders.js |
| sliderValues | 14541 | 5 | — | 0190-sliders.js |
| sliderShown | 14546 | 1 | — | 0190-sliders.js |
| sliderBox | 14549 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14677 | 22 | — | 0190-sliders.js |
| sliderGif | 14701 | 39 | — | 0190-sliders.js |
| frameWithBand | 14741 | 12 | — | 0190-sliders.js |
| closedCurve | 14755 | 6 | — | 0190-sliders.js |
| selfCrossings | 14767 | 35 | — | 0190-sliders.js |
| crossesItself | 14802 | 40 | — | 0190-sliders.js |
| polarCover | 14851 | 42 | — | 0190-sliders.js |
| overlapShare | 14893 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14933 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14964 | 1 | — | 0190-sliders.js |
| curveValue | 14965 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14986 | 23 | — | 0190-sliders.js |
| computeCurves | 15009 | 12 | — | 0190-sliders.js |
| curvesBox | 15022 | 8 | — | 0190-sliders.js |
| drawCurves | 15030 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15050 | 10 | — | 0190-sliders.js |
| openPlot | 15060 | 213 | — | 0190-sliders.js |
| openPlotWith | 15281 | 30 | — | 0190-sliders.js |
| askEngine | 15316 | 4 | — | 0190-sliders.js |
| askNumber | 15325 | 4 | — | 0190-sliders.js |
| askText | 15331 | 1 | — | 0190-sliders.js |
| withoutC | 15335 | 8 | — | 0190-sliders.js |
| applyPending | 15344 | 45 | — | 0190-sliders.js |
| compute | 15389 | 98 | — | 0190-sliders.js |
| autoView | 15487 | 50 | — | 0190-sliders.js |
| ctlRoom | 15538 | 4 | — | 0190-sliders.js |
| withoutRoom | 15543 | 5 | — | 0190-sliders.js |
| gifRoom | 15549 | 5 | — | 0190-sliders.js |
| niceStep | 15554 | 6 | — | 0190-sliders.js |
| fmt | 15561 | 7 | — | 0190-sliders.js |
| gridValues | 15570 | 8 | — | 0190-sliders.js |
| viewOk | 15579 | 4 | — | 0190-sliders.js |
| draw | 15583 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15694 | 27 | — | 0190-sliders.js |
| shortValue | 15723 | 10 | — | 0190-sliders.js |
| zoom | 15733 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15764 | 134 | — | 0190-sliders.js |
| showPoint | 15898 | 22 | — | 0190-sliders.js |
| setItems | 15921 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15953 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16001 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16002 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16007 | 13 | — | 0200-calculus-in-the-2d.js |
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
| defsNow | 28271 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28277 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28293 | 1 | — | 0380-user-definitions.js |
| openDefs | 28294 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28449 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28457 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28476 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28504 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28514 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28515 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28524 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28535 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28545 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28589 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28610 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28622 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28635 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28648 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28649 | 28 | — | 0400-history-search-selection.js |
| selKey | 28682 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28683 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28707 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28732 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28740 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28769 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28776 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28790 | 15 | — | 0400-history-search-selection.js |
| selMore | 28805 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28878 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28883 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28895 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28896 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28912 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28921 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28951 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28965 | 7 | — | 0410-memory-keys.js |
| showMemory | 28972 | 12 | — | 0410-memory-keys.js |
| memOp | 28990 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29010 | 1 | — | 0410-memory-keys.js |
| memRecall | 29019 | 3 | — | 0410-memory-keys.js |
| memAdd | 29024 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29094 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29109 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29126 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29131 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29148 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29158 | 5 | — | 0420-what-is-new.js |
| CARDS | 29165 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29173 | 5 | — | 0420-what-is-new.js |
| closeNews | 29180 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29181 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29225 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29248 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29249 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29252 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29263 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29265 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29293 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29299 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29307 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29312 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29321 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29371 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29373 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29389 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29399 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29409 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29417 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29419 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29440 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29462 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29480 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29489 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29506 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29509 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29515 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29524 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29534 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29545 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29570 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29574 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29581 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29602 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29603 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29617 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29623 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29629 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29644 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29748 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29755 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29783 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29789 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29798 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29805 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29812 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29818 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29823 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29828 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29829 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29830 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29839 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29844 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29855 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29862 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29886 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29889 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29906 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29937 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29947 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29952 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29955 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29958 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29962 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29973 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29992 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30214 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30231 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30233 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30241 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30245 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30252 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30261 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30268 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30275 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30298 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30299 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30303 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30315 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30329 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30391 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30424 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30511 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30528 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30533 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30539 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30577 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30579 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30581 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30584 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30591 | 1 | — | 0440-everyday-calculations.js |
| grown | 30594 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30596 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30676 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30678 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30718 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30725 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30727 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30728 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30730 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30730 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30732 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30734 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30737 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30741 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30741 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30743 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30744 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30745 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30747 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30749 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30762 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30766 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30767 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30771 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30830 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30840 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30850 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30948 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31022 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31071 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31148 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31192 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31202 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31262 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31269 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31271 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31291 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31292 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31293 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31295 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31298 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31299 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31345 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31360 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31364 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31370 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31376 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31423 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31439 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31441 | 5 | — | 0460-statistics-1.js |
| statNum | 31447 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31462 | 5 | — | 0460-statistics-1.js |
| statVal | 31471 | 4 | — | 0460-statistics-1.js |
| statPlain | 31483 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31494 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31506 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31518 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31531 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31538 | 4 | — | 0460-statistics-1.js |
| statMedian | 31548 | 1 | — | 0460-statistics-1.js |
| statSum | 31552 | 5 | — | 0460-statistics-1.js |
| statOne | 31558 | 17 | — | 0460-statistics-1.js |
| allSame | 31578 | 1 | — | 0460-statistics-1.js |
| statLine | 31581 | 17 | — | 0460-statistics-1.js |
| statR2 | 31600 | 10 | — | 0460-statistics-1.js |
| statModels | 31611 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31728 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31742 | 1 | — | 0460-statistics-1.js |
| notePut | 31743 | 1 | — | 0460-statistics-1.js |
| noteSum | 31744 | 1 | — | 0460-statistics-1.js |
| cellPut | 31747 | 1 | — | 0460-statistics-1.js |
| cellSum | 31748 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31749 | 21 | — | 0460-statistics-1.js |
| slipKey | 31798 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31800 | 155 | — | 0460-statistics-1.js |
| importDecode | 31972 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31990 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32011 | 7 | — | 0460-statistics-1.js |
| importParse | 32019 | 33 | — | 0460-statistics-1.js |
| importFailText | 32052 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32066 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32081 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32157 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32181 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32187 | 2 | — | 0460-statistics-1.js |
| noteWord | 32191 | 1 | — | 0460-statistics-1.js |
| noteUses | 32193 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32207 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32897 | 9 | — | 0470-statistics-2.js |
| DISTS | 32907 | 7 | — | 0470-statistics-2.js |
| distCheck | 32916 | 7 | — | 0470-statistics-2.js |
| distPdf | 32924 | 14 | — | 0470-statistics-2.js |
| distMoments | 32959 | 7 | — | 0470-statistics-2.js |
| distRange | 32966 | 8 | — | 0470-statistics-2.js |
| distExpr | 32980 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32995 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33015 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33058 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33086 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33102 | 8 | — | 0470-statistics-2.js |
| tickNum | 33110 | 1 | — | 0470-statistics-2.js |
| binStep | 33114 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33125 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33127 | 1 | — | 0470-statistics-2.js |
| statsNow | 33133 | 1 | — | 0470-statistics-2.js |
| statsWith | 33140 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33152 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33175 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33189 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33943 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33949 | 5 | — | 0470-statistics-2.js |
| unitKind | 33967 | 1 | — | 0470-statistics-2.js |
| convUnits | 33970 | 1 | — | 0470-statistics-2.js |
| unitShort | 33972 | 1 | — | 0470-statistics-2.js |
| unitName | 33974 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33976 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33977 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33979 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33981 | 4 | — | 0470-statistics-2.js |
| plainText | 33991 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33993 | 6 | — | 0470-statistics-2.js |
| currencySign | 34000 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34007 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34013 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34015 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34018 | 1 | — | 0470-statistics-2.js |
| unitParts | 34020 | 13 | — | 0470-statistics-2.js |
| unitWords | 34034 | 1 | — | 0470-statistics-2.js |
| unitFind | 34036 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34058 | 33 | — | 0470-statistics-2.js |
| openConverter | 34093 | 5 | — | 0470-statistics-2.js |
| convertPane | 34105 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34112 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34574 | 6 | — | 0480-tools-1.js |
| toolTexts | 34585 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34598 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34607 | 4 | — | 0480-tools-1.js |
| toolMoment | 34616 | 1 | — | 0480-tools-1.js |
| toolCopy | 34617 | 1 | — | 0480-tools-1.js |
| toolKeep | 34618 | 1 | — | 0480-tools-1.js |
| toolMemo | 34620 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34621 | 1 | — | 0480-tools-1.js |
| itApi | 34622 | 8 | — | 0480-tools-1.js |
| loadCAD | 34631 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34637 | 4 | — | 0480-tools-1.js |
| cadApi | 34641 | 12 | — | 0480-tools-1.js |
| openCAD | 34653 | 4 | — | 0480-tools-1.js |
| pickCad | 34659 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34684 | 8 | — | 0480-tools-1.js |
| cadArrived | 34692 | 26 | — | 0480-tools-1.js |
| loadAR | 34719 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34722 | 4 | — | 0480-tools-1.js |
| arApi | 34728 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34735 | 3 | — | 0480-tools-1.js |
| loadTech | 34741 | 4 | — | 0480-tools-1.js |
| jsonOf | 34745 | 1 | — | 0480-tools-1.js |
| techApi | 34746 | 23 | — | 0480-tools-1.js |
| openTech | 34769 | 3 | — | 0480-tools-1.js |
| openToolLine | 34773 | 1 | — | 0480-tools-1.js |
| itKindOf | 34778 | 17 | — | 0480-tools-1.js |
| itWork | 34795 | 4 | — | 0480-tools-1.js |
| itPreview | 34800 | 8 | — | 0480-tools-1.js |
| itCommit | 34809 | 13 | — | 0480-tools-1.js |
| updateItBand | 34825 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34841 | 3 | — | 0480-tools-1.js |
| useTool | 34844 | 12 | — | 0480-tools-1.js |
| toolRow | 34856 | 5 | — | 0480-tools-1.js |
| openTools | 34862 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34930 | 2 | — | 0480-tools-1.js |
| PV | 34933 | 23 | — | 0480-tools-1.js |
| PHYS | 34958 | 146 | — | 0480-tools-1.js |
| typedSig | 35106 | 8 | — | 0480-tools-1.js |
| sigRound | 35118 | 17 | — | 0480-tools-1.js |
| unitShow | 35136 | 1 | — | 0480-tools-1.js |
| supNum | 35137 | 1 | — | 0480-tools-1.js |
| unitDim | 35140 | 8 | — | 0480-tools-1.js |
| closedExpr | 35151 | 1 | — | 0480-tools-1.js |
| physValue | 35152 | 16 | — | 0480-tools-1.js |
| physParse | 35169 | 6 | — | 0480-tools-1.js |
| physAsk | 35188 | 1 | — | 0480-tools-1.js |
| physGate | 35190 | 21 | — | 0480-tools-1.js |
| physSolve | 35211 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35263 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35460 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35461 | 1 | — | 0480-tools-1.js |
| prRng | 35464 | 5 | — | 0480-tools-1.js |
| prGcd | 35469 | 1 | — | 0480-tools-1.js |
| prQ | 35470 | 1 | — | 0480-tools-1.js |
| prQtext | 35471 | 1 | — | 0480-tools-1.js |
| prPoly | 35474 | 9 | — | 0480-tools-1.js |
| prMake | 35484 | 75 | — | 0480-tools-1.js |
| prSteps | 35560 | 1 | — | 0480-tools-1.js |
| prAsk | 35561 | 6 | — | 0480-tools-1.js |
| prAnswer | 35568 | 8 | — | 0480-tools-1.js |
| prParts | 35577 | 7 | — | 0480-tools-1.js |
| prJudge | 35585 | 23 | — | 0480-tools-1.js |
| prHint | 35609 | 11 | — | 0480-tools-1.js |
| prRedo | 35620 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35621 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35622 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35626 | 2 | — | 0480-tools-1.js |
| prIsIT | 35628 | 1 | — | 0480-tools-1.js |
| prSub | 35629 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35630 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35631 | 76 | — | 0480-tools-1.js |
| prAskIT | 35707 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35733 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35745 | 18 | — | 0480-tools-1.js |
| prHintIT | 35764 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35792 | 32 | — | 0480-tools-1.js |
| itGoName | 35940 | 6 | — | 0490-tools-2.js |
| itGo | 35946 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35951 | 23 | — | 0490-tools-2.js |
| openITIndex | 35974 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35988 | 13 | — | 0490-tools-2.js |
| prPrint | 36001 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36011 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36121 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36205 | 1 | — | 0490-tools-2.js |
| cardOf | 36214 | 1 | — | 0490-tools-2.js |
| levelName | 36215 | 1 | — | 0490-tools-2.js |
| openLearn | 36216 | 31 | — | 0490-tools-2.js |
| cardGraph | 36248 | 37 | — | 0490-tools-2.js |
| cardExample | 36289 | 18 | — | 0490-tools-2.js |
| cardSection | 36307 | 1 | — | 0490-tools-2.js |
| symLearned | 36324 | 1 | — | 0490-tools-2.js |
| symDictInto | 36325 | 25 | — | 0490-tools-2.js |
| symExample | 36354 | 7 | — | 0490-tools-2.js |
| symSlider | 36362 | 28 | — | 0490-tools-2.js |
| openSymCard | 36391 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36418 | 33 | — | 0490-tools-2.js |
| openCard | 36452 | 35 | — | 0490-tools-2.js |
| autoArgs | 36488 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36489 | 27 | — | 0490-tools-2.js |
| keyWhere | 36520 | 8 | — | 0490-tools-2.js |
| howShown | 36528 | 1 | — | 0490-tools-2.js |
| howGo | 36529 | 1 | — | 0490-tools-2.js |
| howRow | 36530 | 9 | — | 0490-tools-2.js |
| cardForLine | 36540 | 24 | — | 0490-tools-2.js |
| cardKeys | 36565 | 1 | — | 0490-tools-2.js |
| cardHow | 36570 | 7 | — | 0490-tools-2.js |
| lsE | 36578 | 1 | — | 0490-tools-2.js |
| lsS | 36579 | 1 | — | 0490-tools-2.js |
| ownText | 36581 | 1 | — | 0490-tools-2.js |
| lessonFill | 36592 | 10 | — | 0490-tools-2.js |
| prHow | 36604 | 1 | — | 0490-tools-2.js |
| unitSheet | 36607 | 10 | — | 0490-tools-2.js |
| newestLine | 36620 | 1 | — | 0490-tools-2.js |
| openToolId | 36621 | 1 | — | 0490-tools-2.js |
| open3dTry | 36630 | 7 | — | 0490-tools-2.js |
| needLine | 36637 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36638 | 36 | — | 0490-tools-2.js |
| openAppCard | 36674 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36693 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36698 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36706 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36718 | 8 | — | 0500-lists.js |
| openLists | 36726 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36750 | 2 | — | 0510-result-actions.js |
| copyActs | 36752 | 1 | — | 0510-result-actions.js |
| valueSheet | 36753 | 6 | — | 0510-result-actions.js |
| resultSheet | 36767 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36780 | 7 | — | 0510-result-actions.js |
| keepResult | 36795 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36805 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36981 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37189 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37231 | 1 | — | 0520-settings.js |
| updateChips | 37232 | 12 | — | 0520-settings.js |
| fitBar | 37252 | 6 | — | 0520-settings.js |
| fitEntry | 37277 | 28 | — | 0520-settings.js |
| fieldInSight | 37307 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37317 | 10 | — | 0520-settings.js |
| precisionOther | 37328 | 6 | — | 0520-settings.js |
| cycle | 37334 | 7 | — | 0520-settings.js |
| quickNow | 37345 | 1 | — | 0520-settings.js |
| quickSheet | 37346 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37368 | 6 | — | 0520-settings.js |
| saveSettings | 37379 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37397 | 5 | — | 0530-about.js |
| shareApp | 37403 | 6 | — | 0530-about.js |
| sendFeedback | 37411 | 9 | — | 0530-about.js |
| openAbout | 37420 | 53 | — | 0530-about.js |
| loadLicenses | 37474 | 10 | — | 0530-about.js |
| openLicenses | 37484 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37513 | 1 | — | 0540-pro.js |
| proPrompt | 37519 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37556 | 5 | — | 0540-pro.js |
| openTerms | 37564 | 1 | — | 0540-pro.js |
| cautionLine | 37570 | 4 | — | 0540-pro.js |
| joinSentences | 37575 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37580 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37592 | 1 | — | 0540-pro.js |
| PRO_LINE | 37594 | 24 | — | 0540-pro.js |
| PRO_INFO | 37619 | 32 | — | 0540-pro.js |
| proFeatures | 37655 | 7 | — | 0540-pro.js |
| proIco | 37685 | 6 | — | 0540-pro.js |
| freeFeatures | 37692 | 6 | — | 0540-pro.js |
| openPro | 37698 | 7 | — | 0540-pro.js |
| proStrip | 37709 | 18 | — | 0540-pro.js |
| fillPro | 37727 | 78 | — | 0540-pro.js |
| buyPro | 37805 | 4 | — | 0540-pro.js |
| restorePro | 37809 | 5 | — | 0540-pro.js |
| proChanged | 37815 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37831 | 30 | — | 0550-export.js |
| plainNumber | 37866 | 4 | — | 0550-export.js |
| clearHistImport | 37878 | 4 | histImport | 0550-export.js |
| importHistory | 37882 | 6 | histImport | 0550-export.js |
| csvContext | 37903 | 6 | — | 0550-export.js |
| readContext | 37909 | 13 | — | 0550-export.js |
| mapSnapshot | 37922 | 1 | — | 0550-export.js |
| fitFormOk | 37927 | 1 | — | 0550-export.js |
| histArith | 37928 | 1 | — | 0550-export.js |
| histValueOk | 37929 | 1 | — | 0550-export.js |
| saysExact | 37932 | 1 | — | 0550-export.js |
| keptValueOk | 37933 | 1 | — | 0550-export.js |
| histDec | 37941 | 1 | — | 0550-export.js |
| histKindCell | 37949 | 1 | — | 0550-export.js |
| histValueCell | 37957 | 1 | — | 0550-export.js |
| histSolFits | 37960 | 9 | — | 0550-export.js |
| histValueFits | 37972 | 21 | — | 0550-export.js |
| histToolFromFile | 37997 | 15 | — | 0550-export.js |
| exprForm | 38016 | 1 | — | 0550-export.js |
| histKeyExpr | 38017 | 1 | — | 0550-export.js |
| histFromComma | 38019 | 7 | — | 0550-export.js |
| histFromFile | 38030 | 6 | — | 0550-export.js |
| histExprFromFile | 38039 | 4 | — | 0550-export.js |
| histMinute | 38045 | 1 | — | 0550-export.js |
| histFileSame | 38058 | 23 | — | 0550-export.js |
| histAnswerKey | 38084 | 6 | — | 0550-export.js |
| histSameLine | 38093 | 2 | — | 0550-export.js |
| renumberRead | 38099 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38114 | 6 | — | 0550-export.js |
| parseHistoryFile | 38121 | 98 | — | 0550-export.js |
| histCsvKey | 38244 | 1 | — | 0550-export.js |
| readHistoryFile | 38253 | 85 | histPinned | 0550-export.js |
| historyFileText | 38342 | 1 | — | 0550-export.js |
| exportHistory | 38345 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38369 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38374 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38382 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38392 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38398 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38407 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38425 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38455 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38478 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38490 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38501 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38539 | 7 | — | 0570-back-pause.js |
| resetKeys | 38550 | 5 | — | 0570-back-pause.js |
| resetSheet | 38555 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38580 | 12 | — | 0570-back-pause.js |
| undoReady | 38594 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38598 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38600 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38603 | 7 | — | 0570-back-pause.js |
| resetAll | 38610 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38640 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38649 | 23 | — | 0570-back-pause.js |
| defsOf | 38672 | 1 | — | 0570-back-pause.js |
| namesGone | 38674 | 10 | — | 0570-back-pause.js |
| putBackLater | 38687 | 7 | — | 0570-back-pause.js |
| lostSheet | 38696 | 10 | — | 0570-back-pause.js |
| resetUndo | 38706 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38767 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38776 | 4 | — | 0570-back-pause.js |
| plainObj | 38780 | 1 | — | 0570-back-pause.js |
| keptInner | 38782 | 1 | — | 0570-back-pause.js |
| nameOk | 38784 | 1 | — | 0570-back-pause.js |
| textOk | 38785 | 1 | — | 0570-back-pause.js |
| defVarOk | 38786 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38787 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38790 | 2 | — | 0570-back-pause.js |
| backupValue | 38793 | 57 | — | 0570-back-pause.js |
| backupCheck | 38853 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38902 | 4 | — | 0570-back-pause.js |
| utf8Size | 38927 | 10 | — | 0570-back-pause.js |
| megabytes | 38937 | 1 | — | 0570-back-pause.js |
| groupedInt | 38938 | 1 | — | 0570-back-pause.js |
| backupOver | 38940 | 35 | — | 0570-back-pause.js |
| backupData | 38976 | 24 | — | 0570-back-pause.js |
| backupExport | 39000 | 31 | — | 0570-back-pause.js |
| backupSaved | 39032 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39046 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39064 | 13 | — | 0570-back-pause.js |
| backupArrived | 39078 | 7 | — | 0570-back-pause.js |
| backupSheet | 39086 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39116 | 1 | — | 0570-back-pause.js |
| defineEach | 39118 | 13 | — | 0570-back-pause.js |
| backupApply | 39131 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39182 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39183 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39216 | 3 | — | 0580-boot.js |
| activeSkin | 39219 | 1 | — | 0580-boot.js |
| skinFace | 39221 | 6 | — | 0580-boot.js |
| openSettingAt | 39228 | 8 | — | 0580-boot.js |
| openThemes | 39237 | 5 | — | 0580-boot.js |
| closeSkinTip | 39247 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39248 | 21 | skinTip | 0580-boot.js |
| tellBars | 39272 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39282 | 7 | — | 0580-boot.js |
| addKeyHint | 39290 | 4 | — | 0580-boot.js |
| syncKeyHints | 39294 | 6 | — | 0580-boot.js |
| fitKeyHints | 39302 | 13 | — | 0580-boot.js |
| applyTheme | 39316 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39347 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39372 | 19 | — | 0580-boot.js |
| chooseLanguage | 39394 | 5 | — | 0580-boot.js |
| langAutoLabel | 39400 | 5 | — | 0580-boot.js |
| langAutoNote | 39405 | 1 | — | 0580-boot.js |
| setLanguage | 39406 | 27 | — | 0580-boot.js |
| laterScript | 39462 | 23 | — | 0580-boot.js |
| holdTaps | 39487 | 18 | — | 0580-boot.js |
| readKatex | 39506 | 19 | — | 0580-boot.js |
| afterStart | 39526 | 1 | — | 0580-boot.js |
| boot | 39527 | 34 | — | 0580-boot.js |
| startEngine | 39563 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39565 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39610 | 7 | — | 0580-boot.js |
