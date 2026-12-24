# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,993、ページの関数の一番上の関数 1,644、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23033 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30929 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29960 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24421 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5196 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22777 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25859 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27828 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| buildConverter | 31681 | 209 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSettings | 34486 | 208 | settings | 0520-settings.js |
| openPlot | 13664 | 207 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16587 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25073 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21863 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32736 | 187 | tools | 0480-tools-1.js |
| openWhole | 9001 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19181 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20856 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19947 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16810 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21655 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11371 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29560 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26212 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32485 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16330 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17373 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4671 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16082 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14362 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11539 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1792 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2783 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28062 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1636 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10731 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1799 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2288 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2524 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26384 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8121 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2748 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26512 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29833 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1796 | 48 | 2 | keepLine, releaseKept |
| histSel | 1774 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1801 | 7 | 2 | liveCell, liveCellOff |
| page | 2083 | 7 | 2 | setPage, settingsChanged |
| sugData | 12488 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1776 | 5 | 2 | memAdd, memOp |
| backupTip | 36620 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1774 | 4 | 2 | closeNews, showNews |
| fromBand | 1802 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5162 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5162 | 3 | 2 | commit, commitWork |
| skinTip | 36685 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1774 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1801 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1872 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1800 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5162 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11922 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12488 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35328 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3447 | 11 | 1 | startEngine |
| ansNos | 1654 | 10 | 1 | setAnsNos |
| PRO | 1202 | 6 | 1 | proChanged |
| keysFolded | 2332 | 6 | 1 | foldKeys |
| dualKeys | 2288 | 5 | 1 | applyDualKeys |
| histTouching | 1815 | 4 | 1 | histTouchEnd |
| rpnKeys | 2243 | 4 | 1 | buildKeypad |
| digitsSeen | 27266 | 4 | 1 | digitsMark |
| histReveal | 1805 | 3 | 1 | revealHistLine |
| pinch | 1932 | 3 | 1 | bindPinch |
| engineName | 34841 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1800 | 2 | 1 | showPreview |
| progEl | 2460 | 2 | 1 | progBand |
| previewTimer | 3447 | 2 | 1 | exprChanged |
| busyTimer | 5162 | 2 | 1 | commitWork |
| flashTimer | 5482 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 807 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 7 | toastTimer | 0020-helpers.js |
| copyText | 392 | 4 | — | 0020-helpers.js |
| openUrl | 396 | 4 | — | 0020-helpers.js |
| manualLang | 410 | 1 | — | 0020-helpers.js |
| manualUrl | 411 | 1 | — | 0020-helpers.js |
| manualPdf | 412 | 1 | — | 0020-helpers.js |
| loadManual | 413 | 11 | — | 0020-helpers.js |
| openManualWeb | 425 | 4 | — | 0020-helpers.js |
| openManual | 430 | 13 | — | 0020-helpers.js |
| renderManual | 443 | 32 | — | 0020-helpers.js |
| manualGo | 475 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 575 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 785 | 1 | — | 0040-settings.js |
| clampText | 786 | 1 | — | 0040-settings.js |
| textFactor | 787 | 1 | — | 0040-settings.js |
| textScale | 788 | 1 | — | 0040-settings.js |
| histScale | 789 | 1 | — | 0040-settings.js |
| wrapMode | 797 | 1 | — | 0040-settings.js |
| wrapChars | 798 | 1 | — | 0040-settings.js |
| applyWrap | 799 | 5 | — | 0040-settings.js |
| applyTextSize | 808 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 824 | 5 | refitT | 0040-settings.js |
| setTextFactor | 831 | 8 | — | 0040-settings.js |
| saveSettings | 889 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 909 | 4 | — | 0050-number-format.js |
| localeFormat | 916 | 11 | — | 0050-number-format.js |
| groupLike | 934 | 14 | — | 0050-number-format.js |
| applyNumFmt | 949 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 981 | 14 | — | 0050-number-format.js |
| isDigit | 995 | 1 | — | 0050-number-format.js |
| ungroupDots | 1001 | 5 | — | 0050-number-format.js |
| unApart | 1009 | 1 | — | 0050-number-format.js |
| toInternal | 1010 | 12 | — | 0050-number-format.js |
| basedPoint | 1023 | 1 | — | 0050-number-format.js |
| toDisplay | 1026 | 1 | — | 0050-number-format.js |
| answerDisplay | 1028 | 1 | — | 0050-number-format.js |
| withSigns | 1029 | 7 | — | 0050-number-format.js |
| displayed | 1036 | 8 | — | 0050-number-format.js |
| mathSource | 1061 | 13 | — | 0050-number-format.js |
| commaMath | 1075 | 17 | — | 0050-number-format.js |
| decSign | 1093 | 1 | — | 0050-number-format.js |
| digitSpaces | 1105 | 27 | — | 0050-number-format.js |
| groupedRun | 1135 | 11 | — | 0050-number-format.js |
| barsProblem | 1149 | 5 | — | 0050-number-format.js |
| formatProblem | 1155 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1203 | 8 | — | 0060-pro.js |
| proOffered | 1211 | 1 | — | 0060-pro.js |
| hasPro | 1212 | 1 | — | 0060-pro.js |
| proGate | 1283 | 6 | — | 0060-pro.js |
| maxPrecision | 1289 | 1 | — | 0060-pro.js |
| try3dLeft | 1299 | 4 | — | 0060-pro.js |
| can3d | 1303 | 1 | — | 0060-pro.js |
| may3d | 1305 | 1 | — | 0060-pro.js |
| open3dOk | 1307 | 6 | — | 0060-pro.js |
| startTry3d | 1313 | 6 | — | 0060-pro.js |
| endTry3d | 1320 | 7 | — | 0060-pro.js |
| showTry3d | 1327 | 1 | — | 0060-pro.js |
| trycadLeft | 1332 | 1 | — | 0060-pro.js |
| trycadMark | 1336 | 1 | — | 0060-pro.js |
| trycadWasOn | 1337 | 1 | — | 0060-pro.js |
| cadOk | 1338 | 12 | — | 0060-pro.js |
| endTrycad | 1350 | 6 | — | 0060-pro.js |
| left3d | 1358 | 6 | — | 0060-pro.js |
| reviewApi | 1388 | 4 | — | 0060-pro.js |
| reviewRec | 1392 | 1 | — | 0060-pro.js |
| installTime | 1400 | 6 | — | 0060-pro.js |
| reviewWhy | 1407 | 22 | — | 0060-pro.js |
| reviewMoment | 1430 | 6 | — | 0060-pro.js |
| askReview | 1436 | 6 | — | 0060-pro.js |
| reviewNote | 1442 | 1 | — | 0060-pro.js |
| noteUse | 1448 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1453 | 9 | — | 0060-pro.js |
| reviewDone | 1463 | 7 | — | 0060-pro.js |
| decimalsOnly | 1477 | 1 | — | 0060-pro.js |
| optsFor | 1478 | 4 | — | 0060-pro.js |
| addNotes | 1485 | 4 | — | 0060-pro.js |
| exactBeside | 1492 | 4 | — | 0060-pro.js |
| plainerForms | 1496 | 17 | — | 0060-pro.js |
| engineOpts | 1513 | 7 | — | 0060-pro.js |
| timeLimit | 1543 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1561 | 14 | — | 0070-history.js |
| histLineCheck | 1601 | 16 | — | 0070-history.js |
| validAnsNo | 1617 | 1 | — | 0070-history.js |
| histNoOf | 1635 | 1 | — | 0070-history.js |
| numberLines | 1638 | 6 | histNo | 0070-history.js |
| ansSkip | 1653 | 1 | — | 0070-history.js |
| setAnsNos | 1662 | 4 | ansNos | 0070-history.js |
| ansOf | 1668 | 13 | — | 0070-history.js |
| ansFollowHistory | 1683 | 9 | — | 0070-history.js |
| ansOfNow | 1693 | 7 | — | 0070-history.js |
| keepAsAns | 1702 | 15 | — | 0070-history.js |
| ansNowIndex | 1718 | 6 | — | 0070-history.js |
| ansNowAt | 1725 | 6 | — | 0070-history.js |
| toAsk | 1746 | 1 | — | 0070-history.js |
| askUses | 1747 | 16 | — | 0070-history.js |
| saveHistoryNow | 1764 | 1 | — | 0070-history.js |
| trimHistory | 1767 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1826 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1832 | 1 | — | 0080-elements-1.js |
| histUser | 1833 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1834 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1860 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1875 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1886 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1908 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1914 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1933 | 1 | — | 0080-elements-1.js |
| pinchApply | 1936 | 9 | — | 0080-elements-1.js |
| freezeLong | 1949 | 9 | — | 0080-elements-1.js |
| thawLong | 1958 | 1 | — | 0080-elements-1.js |
| bindPinch | 1959 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2069 | 1 | — | 0080-elements-1.js |
| makeKey | 2108 | 45 | — | 0080-elements-1.js |
| bindPress | 2156 | 26 | — | 0080-elements-1.js |
| openVarPop | 2185 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2199 | 1 | — | 0080-elements-1.js |
| symPage | 2203 | 23 | — | 0080-elements-1.js |
| symFields | 2227 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2244 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2290 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2313 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2314 | 12 | — | 0080-elements-1.js |
| foldKeys | 2333 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2349 | 35 | — | 0080-elements-1.js |
| setPage | 2384 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2397 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2410 | 9 | — | 0080-elements-1.js |
| progOn | 2430 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2431 | 4 | — | 0080-elements-1.js |
| progType | 2436 | 7 | — | 0080-elements-1.js |
| progInt | 2444 | 5 | — | 0080-elements-1.js |
| progParts | 2449 | 11 | — | 0080-elements-1.js |
| progBand | 2461 | 10 | progEl | 0080-elements-1.js |
| progSave | 2471 | 1 | — | 0080-elements-1.js |
| rpnClean | 2487 | 10 | — | 0080-elements-1.js |
| rpnItem | 2498 | 8 | — | 0080-elements-1.js |
| rpnLine | 2507 | 1 | — | 0080-elements-1.js |
| rpnFill | 2509 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2516 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2523 | 1 | — | 0080-elements-1.js |
| rpnSave | 2525 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2526 | 1 | — | 0080-elements-1.js |
| rpnKey | 2530 | 7 | — | 0080-elements-1.js |
| rpnArg | 2540 | 14 | — | 0080-elements-1.js |
| rpnWork | 2557 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2567 | 1 | — | 0080-elements-1.js |
| rpnTake | 2568 | 15 | — | 0080-elements-1.js |
| rpnOp | 2583 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2608 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2619 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2630 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2636 | 7 | — | 0080-elements-1.js |
| rpnShown | 2647 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2660 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2691 | 6 | — | 0080-elements-1.js |
| progRefresh | 2698 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2703 | 37 | — | 0080-elements-1.js |
| offerUndo | 2749 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2754 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2772 | 8 | — | 0080-elements-1.js |
| tgt | 2784 | 1 | — | 0080-elements-1.js |
| targetChanged | 2785 | 1 | — | 0080-elements-1.js |
| boxSelected | 2787 | 1 | — | 0080-elements-1.js |
| insert | 2788 | 32 | — | 0080-elements-1.js |
| naturalKey | 2825 | 17 | — | 0080-elements-1.js |
| naturalMove | 2844 | 11 | — | 0080-elements-1.js |
| mlOn | 2862 | 1 | — | 0080-elements-1.js |
| mlSetup | 2873 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2902 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2904 | 1 | — | 0080-elements-1.js |
| mlFromField | 2907 | 12 | — | 0080-elements-1.js |
| mlChanged | 2920 | 12 | — | 0080-elements-1.js |
| mlWords | 2933 | 5 | — | 0080-elements-1.js |
| mlTeX | 2943 | 15 | — | 0080-elements-1.js |
| mlInsert | 2959 | 11 | — | 0080-elements-1.js |
| mlAction | 2971 | 9 | — | 0080-elements-1.js |
| action | 2980 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3070 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3188 | 14 | — | 0080-elements-1.js |
| autosize | 3202 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3224 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3231 | 15 | — | 0080-elements-1.js |
| revealX | 3246 | 15 | — | 0080-elements-1.js |
| focusExpr | 3261 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3279 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3319 | 1 | — | 0086-key-modes.js |
| kmParen | 3321 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3327 | 5 | — | 0086-key-modes.js |
| kmPlace | 3334 | 4 | — | 0086-key-modes.js |
| kmBuild | 3338 | 15 | — | 0086-key-modes.js |
| kmSet | 3353 | 4 | — | 0086-key-modes.js |
| kmSync | 3358 | 18 | — | 0086-key-modes.js |
| kmLeave | 3377 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3381 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3400 | 9 | — | 0090-elements-2.js |
| givenExpr | 3416 | 21 | — | 0090-elements-2.js |
| normalizeField | 3437 | 7 | — | 0090-elements-2.js |
| noteField | 3454 | 9 | — | 0090-elements-2.js |
| stepField | 3463 | 13 | — | 0090-elements-2.js |
| syncTyping | 3478 | 1 | — | 0090-elements-2.js |
| exprChanged | 3479 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3500 | 1 | — | 0090-elements-2.js |
| asRead | 3501 | 1 | — | 0090-elements-2.js |
| treeProblem | 3503 | 17 | — | 0090-elements-2.js |
| isOpen | 3521 | 1 | — | 0090-elements-2.js |
| updateMathView | 3525 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3555 | 8 | — | 0090-elements-2.js |
| mathMarks | 3566 | 9 | — | 0090-elements-2.js |
| naturalSource | 3578 | 8 | — | 0090-elements-2.js |
| revealAt | 3586 | 10 | — | 0090-elements-2.js |
| revealIn | 3597 | 5 | — | 0090-elements-2.js |
| inputNotes | 3634 | 74 | — | 0090-elements-2.js |
| withNotes | 3710 | 10 | — | 0090-elements-2.js |
| previewFor | 3722 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3747 | 9 | — | 0090-elements-2.js |
| previewRefs | 3759 | 9 | — | 0090-elements-2.js |
| runPreview | 3768 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3805 | 16 | — | 0090-elements-2.js |
| shownText | 3822 | 6 | — | 0090-elements-2.js |
| displayResult | 3828 | 6 | — | 0090-elements-2.js |
| copyResultText | 3836 | 5 | — | 0090-elements-2.js |
| latexOf | 3844 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3878 | 20 | — | 0090-elements-2.js |
| ungroupText | 3900 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3906 | 4 | — | 0090-elements-2.js |
| resultText | 3910 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3921 | 40 | — | 0090-elements-2.js |
| supText | 3974 | 1 | — | 0090-elements-2.js |
| topApprox | 3976 | 13 | — | 0090-elements-2.js |
| resultLines | 3990 | 7 | — | 0090-elements-2.js |
| hasUnits | 3998 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4004 | 7 | — | 0090-elements-2.js |
| numberNodes | 4014 | 41 | — | 0090-elements-2.js |
| plainInto | 4056 | 14 | — | 0090-elements-2.js |
| groupText | 4076 | 14 | — | 0090-elements-2.js |
| mathWords | 4094 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4158 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4189 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4226 | 7 | — | 0090-elements-2.js |
| showResult | 4233 | 20 | — | 0090-elements-2.js |
| showReply | 4253 | 1 | — | 0090-elements-2.js |
| fitLines | 4256 | 33 | — | 0090-elements-2.js |
| isMathWord | 4292 | 1 | — | 0090-elements-2.js |
| mathResult | 4295 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4435 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4436 | 6 | — | 0090-elements-2.js |
| localMessage | 4442 | 13 | — | 0090-elements-2.js |
| sayable | 4463 | 1 | — | 0090-elements-2.js |
| POLE | 4464 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4465 | 1 | — | 0090-elements-2.js |
| typedCall | 4467 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4471 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4482 | 1 | — | 0100-giac-1.js |
| casKind | 4486 | 4 | — | 0100-giac-1.js |
| lateReply | 4490 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4492 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4503 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4504 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4514 | 7 | — | 0100-giac-1.js |
| casHint | 4522 | 13 | — | 0100-giac-1.js |
| casLoad | 4538 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4542 | 9 | — | 0100-giac-1.js |
| casFailText | 4553 | 1 | — | 0100-giac-1.js |
| casPlain | 4560 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4561 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4566 | 6 | — | 0100-giac-1.js |
| casChecks | 4575 | 1 | — | 0100-giac-1.js |
| casSame | 4576 | 1 | — | 0100-giac-1.js |
| casClose | 4576 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4577 | 1 | — | 0100-giac-1.js |
| casCheck | 4577 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4584 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4614 | 21 | — | 0100-giac-1.js |
| casAngled | 4640 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4646 | 12 | — | 0100-giac-1.js |
| casSigned | 4661 | 9 | — | 0100-giac-1.js |
| casTry | 4671 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4817 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4840 | 64 | — | 0100-giac-1.js |
| whyNone | 4905 | 6 | — | 0100-giac-1.js |
| topArgs | 4912 | 10 | — | 0100-giac-1.js |
| orderNote | 4924 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4927 | 1 | — | 0100-giac-1.js |
| engineForm | 4928 | 1 | — | 0100-giac-1.js |
| exactAgain | 4939 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4950 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4988 | 15 | — | 0100-giac-1.js |
| quantityName | 5003 | 1 | — | 0100-giac-1.js |
| dimText | 5005 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5017 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5022 | 25 | — | 0100-giac-1.js |
| showPreview | 5055 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5067 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5068 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5069 | 36 | — | 0100-giac-1.js |
| inchHint | 5108 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5119 | 1 | — | 0100-giac-1.js |
| symbolNote | 5122 | 21 | — | 0100-giac-1.js |
| inchNote | 5143 | 11 | — | 0100-giac-1.js |
| cutMessage | 5155 | 6 | — | 0100-giac-1.js |
| commit | 5177 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5193 | 3 | — | 0100-giac-1.js |
| commitWork | 5196 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5476 | 1 | — | 0100-giac-1.js |
| keptStale | 5477 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5479 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5483 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5490 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5536 | 19 | — | 0100-giac-1.js |
| releaseKept | 5557 | 31 | kept | 0100-giac-1.js |
| keptCut | 5594 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5645 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5670 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5680 | 16 | — | 0100-giac-1.js |
| definitionMade | 5696 | 24 | — | 0100-giac-1.js |
| setInput | 5720 | 11 | — | 0100-giac-1.js |
| hasAns | 5737 | 1 | — | 0110-giac-2.js |
| ansResolved | 5738 | 14 | — | 0110-giac-2.js |
| ansAgain | 5757 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5781 | 7 | — | 0110-giac-2.js |
| announce | 5813 | 7 | — | 0110-giac-2.js |
| formBoxes | 5846 | 1 | — | 0110-giac-2.js |
| cfRow | 5848 | 1 | — | 0110-giac-2.js |
| cfCol | 5849 | 1 | — | 0110-giac-2.js |
| cfOp | 5850 | 1 | — | 0110-giac-2.js |
| cfBig | 5851 | 1 | — | 0110-giac-2.js |
| cfT | 5852 | 1 | — | 0110-giac-2.js |
| cfLbl | 5853 | 1 | — | 0110-giac-2.js |
| textWidth | 5953 | 1 | — | 0110-giac-2.js |
| cfTeX | 5955 | 1 | — | 0110-giac-2.js |
| renderTeX | 5956 | 4 | — | 0110-giac-2.js |
| scanBox | 5964 | 11 | — | 0110-giac-2.js |
| boxText | 5976 | 5 | — | 0110-giac-2.js |
| asUnknown | 5984 | 5 | — | 0110-giac-2.js |
| formUnknown | 5992 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5994 | 9 | — | 0110-giac-2.js |
| formVar | 6004 | 5 | — | 0110-giac-2.js |
| formValue | 6009 | 10 | — | 0110-giac-2.js |
| eqNames | 6020 | 4 | — | 0110-giac-2.js |
| countEq | 6024 | 1 | — | 0110-giac-2.js |
| formProblems | 6026 | 36 | — | 0110-giac-2.js |
| formMissing | 6063 | 9 | — | 0110-giac-2.js |
| openForm | 6073 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6196 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6258 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6282 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6332 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6336 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6371 | 7 | — | 0110-giac-2.js |
| showCellPos | 6378 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6383 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6412 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6422 | 1 | — | 0110-giac-2.js |
| buildEquations | 6423 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6457 | 2 | — | 0110-giac-2.js |
| removeEquation | 6459 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6470 | 6 | — | 0110-giac-2.js |
| eqSide | 6477 | 5 | — | 0110-giac-2.js |
| solveExpr | 6482 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6496 | 4 | — | 0110-giac-2.js |
| closeForm | 6500 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6512 | 4 | — | 0110-giac-2.js |
| focusBox | 6519 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6528 | 11 | — | 0110-giac-2.js |
| formEnter | 6542 | 17 | — | 0110-giac-2.js |
| formChanged | 6559 | 68 | — | 0110-giac-2.js |
| revealResult | 6631 | 14 | — | 0110-giac-2.js |
| formInsert | 6646 | 17 | — | 0110-giac-2.js |
| formCalculate | 6663 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6696 | 8 | — | 0110-giac-2.js |
| formRestore | 6704 | 8 | — | 0110-giac-2.js |
| formRemember | 6713 | 19 | — | 0110-giac-2.js |
| keepDraft | 6735 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6740 | 5 | — | 0110-giac-2.js |
| formStep | 6746 | 14 | — | 0110-giac-2.js |
| formClear | 6760 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6771 | 23 | — | 0110-giac-2.js |
| matrixCells | 6795 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6805 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6818 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6835 | 11 | — | 0110-giac-2.js |
| pasteValue | 6848 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6856 | 10 | — | 0110-giac-2.js |
| pastedValues | 6867 | 12 | — | 0110-giac-2.js |
| pasteText | 6881 | 6 | — | 0110-giac-2.js |
| clipApi | 6890 | 1 | — | 0110-giac-2.js |
| clipShow | 6893 | 4 | — | 0110-giac-2.js |
| clipLook | 6897 | 8 | — | 0110-giac-2.js |
| clipPaste | 6905 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6918 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6985 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6994 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7023 | 27 | — | 0110-giac-2.js |
| parseBlock | 7050 | 17 | — | 0110-giac-2.js |
| formPaste | 7067 | 42 | — | 0110-giac-2.js |
| splitTop | 7111 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7122 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7165 | 9 | — | 0110-giac-2.js |
| hasX | 7180 | 1 | — | 0110-giac-2.js |
| r6 | 7181 | 1 | — | 0110-giac-2.js |
| eqVars | 7182 | 4 | — | 0110-giac-2.js |
| formGraphable | 7186 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7206 | 12 | — | 0110-giac-2.js |
| around | 7218 | 1 | — | 0110-giac-2.js |
| pairText | 7219 | 1 | — | 0110-giac-2.js |
| formGraph | 7220 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7304 | 11 | — | 0120-giac-3.js |
| plotSystem | 7316 | 15 | — | 0120-giac-3.js |
| matrixRows | 7342 | 15 | — | 0120-giac-3.js |
| graphRoute | 7357 | 39 | — | 0120-giac-3.js |
| graphOf | 7396 | 23 | — | 0120-giac-3.js |
| graphLabel | 7420 | 2 | — | 0120-giac-3.js |
| plottable | 7427 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7436 | 1 | — | 0120-giac-3.js |
| beforeClose | 7438 | 4 | — | 0120-giac-3.js |
| selectBox | 7444 | 17 | — | 0120-giac-3.js |
| firstPart | 7463 | 1 | — | 0120-giac-3.js |
| referenceParts | 7477 | 1 | — | 0120-giac-3.js |
| referenceText | 7478 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7479 | 1 | — | 0120-giac-3.js |
| lineRefs | 7481 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7482 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7509 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7530 | 20 | — | 0120-giac-3.js |
| putAns | 7553 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7564 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7566 | 1 | — | 0120-giac-3.js |
| hasConstant | 7597 | 4 | — | 0120-giac-3.js |
| rowValue | 7602 | 9 | — | 0120-giac-3.js |
| insertText | 7614 | 1 | — | 0120-giac-3.js |
| wrapValue | 7615 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7618 | 7 | — | 0120-giac-3.js |
| roundHowText | 7626 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7632 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7638 | 1 | — | 0120-giac-3.js |
| sureZeros | 7643 | 5 | — | 0120-giac-3.js |
| farFrom | 7649 | 8 | — | 0120-giac-3.js |
| halfUlp | 7658 | 1 | — | 0120-giac-3.js |
| keptValue | 7666 | 8 | — | 0120-giac-3.js |
| applyUnc | 7676 | 1 | — | 0120-giac-3.js |
| settlePM | 7681 | 1 | — | 0120-giac-3.js |
| settleUnc | 7686 | 22 | — | 0120-giac-3.js |
| pmRight | 7725 | 1 | — | 0120-giac-3.js |
| lossKind | 7726 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7741 | 1 | — | 0120-giac-3.js |
| lossFound | 7745 | 18 | — | 0120-giac-3.js |
| settleLoss | 7765 | 35 | — | 0120-giac-3.js |
| lossPreview | 7802 | 6 | — | 0120-giac-3.js |
| decParts | 7810 | 1 | — | 0120-giac-3.js |
| sigDigits | 7812 | 1 | — | 0120-giac-3.js |
| roundSig | 7814 | 1 | — | 0120-giac-3.js |
| decAgree | 7816 | 1 | — | 0120-giac-3.js |
| curPrecision | 7818 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7822 | 1 | — | 0120-giac-3.js |
| ansBack | 7838 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7856 | 1 | — | 0120-giac-3.js |
| bigGet | 7862 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7865 | 1 | — | 0120-giac-3.js |
| bigTried | 7866 | 1 | — | 0120-giac-3.js |
| hpGet | 7867 | 1 | — | 0120-giac-3.js |
| selUnc | 7871 | 5 | — | 0120-giac-3.js |
| lineUsable | 7877 | 1 | — | 0120-giac-3.js |
| refApprox | 7879 | 6 | — | 0120-giac-3.js |
| refineRefs | 7889 | 36 | — | 0120-giac-3.js |
| askExact | 7931 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7939 | 10 | — | 0120-giac-3.js |
| knowSure | 7951 | 26 | — | 0120-giac-3.js |
| sureRefs | 7978 | 1 | — | 0120-giac-3.js |
| lineAgain | 7984 | 1 | — | 0120-giac-3.js |
| ungrouped | 7985 | 1 | — | 0120-giac-3.js |
| bigExact | 7986 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8027 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8039 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8045 | 4 | — | 0120-giac-3.js |
| insertResult | 8050 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8088 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8097 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8099 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8105 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8106 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8114 | 1 | — | 0120-giac-3.js |
| renderHistory | 8122 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8161 | 4 | — | 0120-giac-3.js |
| drawOlder | 8165 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8180 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8184 | 12 | — | 0120-giac-3.js |
| historyItem | 8197 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8260 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8286 | 16 | — | 0120-giac-3.js |
| oneItems | 8308 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8309 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8310 | 11 | — | 0120-giac-3.js |
| oneLines | 8321 | 14 | — | 0120-giac-3.js |
| edgeFade | 8337 | 6 | — | 0120-giac-3.js |
| fadeSel | 8347 | 1 | — | 0120-giac-3.js |
| fadesIn | 8348 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8361 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8373 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8403 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8454 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8455 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8463 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8498 | 1 | — | 0120-giac-3.js |
| historyMenu | 8499 | 93 | — | 0120-giac-3.js |
| functionOfX | 8595 | 8 | — | 0120-giac-3.js |
| outerParens | 8604 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8623 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8682 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8692 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8702 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8715 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8719 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8731 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8733 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8746 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8749 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8769 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8775 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8776 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8783 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8813 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8814 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8818 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8836 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8954 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9001 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9187 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9249 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9281 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9302 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10416 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10430 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10433 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10439 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10440 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10457 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10461 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10462 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10474 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10484 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10546 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10586 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10715 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10757 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10764 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10765 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10777 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10778 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10779 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10780 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10786 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10812 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10820 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10886 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10928 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10937 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10946 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10955 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10965 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10979 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10995 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11000 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11012 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11013 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11015 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11018 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11024 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11037 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11038 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11040 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11047 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11065 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11076 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11081 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11095 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11111 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 11126 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11127 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11176 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11178 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11221 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11239 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11247 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11268 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11269 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11282 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11298 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11332 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11346 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11353 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11354 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11366 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11371 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11531 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11541 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11559 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11568 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11589 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11595 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11616 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11622 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11632 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11647 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11679 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11684 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11723 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11753 | 4 | — | 0150-a-line-of-the.js |
| layers | 11757 | 17 | — | 0150-a-line-of-the.js |
| panel | 11776 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11821 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11894 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11902 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11923 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11928 | 14 | — | 0160-examples.js |
| runStarter | 11942 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11952 | 1 | — | 0160-examples.js |
| useExample | 12094 | 5 | — | 0160-examples.js |
| openExamples | 12099 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12133 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12173 | 7 | — | 0170-catalogs.js |
| catName | 12217 | 1 | — | 0170-catalogs.js |
| openCatalog | 12336 | 73 | — | 0170-catalogs.js |
| localName | 12414 | 6 | — | 0170-catalogs.js |
| catalogRow | 12420 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12461 | 11 | — | 0170-catalogs.js |
| useItem | 12472 | 5 | — | 0170-catalogs.js |
| unitText | 12514 | 5 | — | 0170-catalogs.js |
| loadSugData | 12519 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12526 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12554 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12570 | 15 | — | 0170-catalogs.js |
| unitsIn | 12587 | 14 | — | 0170-catalogs.js |
| unitNote | 12601 | 1 | — | 0170-catalogs.js |
| conversionChips | 12636 | 13 | — | 0170-catalogs.js |
| nameChips | 12651 | 40 | — | 0170-catalogs.js |
| unitCategory | 12692 | 4 | — | 0170-catalogs.js |
| showSuggest | 12696 | 11 | — | 0170-catalogs.js |
| applySuggest | 12708 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12729 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12771 | 62 | — | 0170-catalogs.js |
| argContext | 12839 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12857 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12893 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12921 | 1 | — | 0180-plot.js |
| topParts | 12923 | 12 | — | 0180-plot.js |
| topEquals | 12936 | 9 | — | 0180-plot.js |
| polarText | 12946 | 1 | — | 0180-plot.js |
| lineItems | 12948 | 28 | — | 0180-plot.js |
| equal2dKey | 12980 | 1 | — | 0180-plot.js |
| equal2dFor | 12981 | 9 | — | 0180-plot.js |
| plotItems | 12990 | 7 | — | 0180-plot.js |
| itemDefines | 13000 | 1 | — | 0180-plot.js |
| boxKind | 13015 | 1 | — | 0180-plot.js |
| tRange | 13017 | 1 | — | 0180-plot.js |
| sampleCurve | 13019 | 27 | — | 0180-plot.js |
| marchCells | 13048 | 48 | — | 0180-plot.js |
| gridAxis | 13096 | 1 | — | 0180-plot.js |
| computeImplicit | 13098 | 50 | — | 0180-plot.js |
| implicitWindow | 13149 | 8 | — | 0180-plot.js |
| shownExpr | 13160 | 1 | — | 0180-plot.js |
| setItems | 13161 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13201 | 1 | — | 0190-sliders.js |
| sliderLetters | 13203 | 10 | — | 0190-sliders.js |
| withSliders | 13214 | 4 | — | 0190-sliders.js |
| sliderOf | 13221 | 9 | — | 0190-sliders.js |
| sliderSet | 13230 | 5 | — | 0190-sliders.js |
| sliderValues | 13235 | 5 | — | 0190-sliders.js |
| sliderShown | 13240 | 1 | — | 0190-sliders.js |
| sliderBox | 13243 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13371 | 22 | — | 0190-sliders.js |
| sliderGif | 13395 | 39 | — | 0190-sliders.js |
| frameWithBand | 13435 | 12 | — | 0190-sliders.js |
| closedCurve | 13449 | 6 | — | 0190-sliders.js |
| selfCrossings | 13461 | 35 | — | 0190-sliders.js |
| crossesItself | 13496 | 38 | — | 0190-sliders.js |
| overlapShare | 13537 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13573 | 1 | — | 0190-sliders.js |
| curveValue | 13574 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13590 | 23 | — | 0190-sliders.js |
| computeCurves | 13613 | 12 | — | 0190-sliders.js |
| curvesBox | 13626 | 8 | — | 0190-sliders.js |
| drawCurves | 13634 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13654 | 10 | — | 0190-sliders.js |
| openPlot | 13664 | 207 | — | 0190-sliders.js |
| openPlotWith | 13879 | 30 | — | 0190-sliders.js |
| askEngine | 13914 | 4 | — | 0190-sliders.js |
| askNumber | 13923 | 4 | — | 0190-sliders.js |
| askText | 13929 | 1 | — | 0190-sliders.js |
| withoutC | 13933 | 8 | — | 0190-sliders.js |
| applyPending | 13942 | 45 | — | 0190-sliders.js |
| compute | 13987 | 98 | — | 0190-sliders.js |
| autoView | 14085 | 50 | — | 0190-sliders.js |
| ctlRoom | 14136 | 4 | — | 0190-sliders.js |
| withoutRoom | 14141 | 5 | — | 0190-sliders.js |
| gifRoom | 14147 | 5 | — | 0190-sliders.js |
| niceStep | 14152 | 6 | — | 0190-sliders.js |
| fmt | 14159 | 7 | — | 0190-sliders.js |
| gridValues | 14168 | 8 | — | 0190-sliders.js |
| viewOk | 14177 | 4 | — | 0190-sliders.js |
| draw | 14181 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14292 | 27 | — | 0190-sliders.js |
| shortValue | 14321 | 10 | — | 0190-sliders.js |
| zoom | 14331 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14362 | 134 | — | 0190-sliders.js |
| showPoint | 14496 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14522 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14570 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14571 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14576 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14592 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14596 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14597 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14612 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14641 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14651 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14672 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14724 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14728 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14729 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14731 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14735 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14746 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14757 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14767 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14793 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14809 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14830 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14837 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14844 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14863 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14881 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14883 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14896 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14923 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14925 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14930 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14943 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14951 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14953 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14973 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14996 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15002 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15009 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15028 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15059 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15071 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15084 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15086 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15091 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15097 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15098 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15100 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15101 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15108 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15119 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15147 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15215 | 62 | — | 0230-area.js |
| syncAreaBox | 15278 | 8 | — | 0230-area.js |
| setAreaOpen | 15288 | 11 | — | 0230-area.js |
| revToggled | 15301 | 11 | — | 0230-area.js |
| revFailed | 15320 | 6 | — | 0230-area.js |
| revLit | 15326 | 1 | — | 0230-area.js |
| revTo3d | 15327 | 25 | — | 0230-area.js |
| revHint | 15354 | 13 | — | 0230-area.js |
| revReady | 15369 | 7 | — | 0230-area.js |
| buildShapes | 15380 | 27 | — | 0230-area.js |
| buildShapes2d | 15407 | 1 | — | 0230-area.js |
| drawShape2d | 15410 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15422 | 23 | — | 0230-area.js |
| areaG | 15445 | 1 | — | 0230-area.js |
| areaTyped | 15449 | 1 | — | 0230-area.js |
| areaPairChanged | 15450 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15522 | 16 | — | 0230-area.js |
| findCrossings | 15542 | 35 | — | 0230-area.js |
| crossingsOver | 15580 | 12 | — | 0230-area.js |
| niceNumber | 15594 | 14 | — | 0230-area.js |
| short | 15608 | 1 | — | 0230-area.js |
| splitRoots | 15610 | 8 | — | 0230-area.js |
| computeArea | 15621 | 11 | — | 0230-area.js |
| areaNotDrawn | 15633 | 10 | — | 0230-area.js |
| areaKey | 15644 | 4 | — | 0230-area.js |
| showAreaMode | 15648 | 7 | — | 0230-area.js |
| setAreaMode | 15655 | 11 | — | 0230-area.js |
| revealArea | 15667 | 9 | — | 0230-area.js |
| computeAreaOnly | 15677 | 75 | — | 0230-area.js |
| seriesY | 15754 | 11 | — | 0230-area.js |
| drawArea | 15765 | 88 | — | 0230-area.js |
| fmtK | 15854 | 5 | — | 0230-area.js |
| revState | 15860 | 4 | — | 0230-area.js |
| revUndoable | 15864 | 12 | — | 0230-area.js |
| revRestore | 15876 | 7 | — | 0230-area.js |
| revOpen | 15884 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15903 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15904 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15906 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15911 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15923 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15926 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15941 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15975 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15982 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15990 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16011 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16021 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16025 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16080 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16082 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16220 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16247 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16330 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16476 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16508 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16521 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16537 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16538 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16540 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16552 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16565 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16572 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16576 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16587 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16793 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16810 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16975 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16993 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16996 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17020 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17040 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17047 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17072 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17085 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17151 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17264 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17299 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17312 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17342 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17364 | 1 | — | 0260-volume.js |
| shapeTo3d | 17366 | 7 | — | 0260-volume.js |
| buildVolume3d | 17373 | 143 | — | 0260-volume.js |
| volumeAuto | 17518 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17530 | 6 | — | 0260-volume.js |
| drawSphere | 17538 | 26 | — | 0260-volume.js |
| clearVolume | 17565 | 8 | — | 0260-volume.js |
| setVolumeShade | 17575 | 15 | — | 0260-volume.js |
| solidNow | 17598 | 7 | — | 0260-volume.js |
| showSolidValues | 17605 | 17 | — | 0260-volume.js |
| solidRefresh | 17623 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17628 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17635 | 30 | — | 0260-volume.js |
| volumeSetup | 17666 | 10 | — | 0260-volume.js |
| realRegion | 17686 | 10 | — | 0260-volume.js |
| findRealRegion | 17696 | 58 | — | 0260-volume.js |
| signChanges | 17755 | 9 | — | 0260-volume.js |
| polar | 17764 | 1 | — | 0260-volume.js |
| regionExpr | 17767 | 6 | — | 0260-volume.js |
| regionNumeric | 17775 | 10 | — | 0260-volume.js |
| regionDigits | 17786 | 1 | — | 0260-volume.js |
| regionExact | 17792 | 1 | — | 0260-volume.js |
| regionIntegral | 17795 | 9 | — | 0260-volume.js |
| aboutValue | 17805 | 1 | — | 0260-volume.js |
| computeVolume | 17808 | 32 | — | 0260-volume.js |
| encOffer | 17843 | 9 | — | 0260-volume.js |
| computeSurface | 17854 | 64 | — | 0260-volume.js |
| encD | 17941 | 1 | — | 0260-volume.js |
| encGrid | 17943 | 5 | — | 0260-volume.js |
| encParts | 17949 | 22 | — | 0260-volume.js |
| encEdge | 17973 | 14 | — | 0260-volume.js |
| nearSimples | 17988 | 12 | — | 0260-volume.js |
| nearSimple | 18000 | 1 | — | 0260-volume.js |
| shiftSq | 18002 | 1 | — | 0260-volume.js |
| encValues | 18004 | 1 | — | 0260-volume.js |
| encRound | 18006 | 39 | — | 0260-volume.js |
| encRect | 18047 | 33 | — | 0260-volume.js |
| encSum | 18082 | 28 | — | 0260-volume.js |
| encNumeric | 18112 | 6 | — | 0260-volume.js |
| encText | 18119 | 12 | — | 0260-volume.js |
| encExpr | 18133 | 13 | — | 0260-volume.js |
| encIntegral | 18148 | 20 | — | 0260-volume.js |
| encRegion | 18171 | 34 | — | 0260-volume.js |
| computeEnclosed | 18206 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18296 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18297 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18310 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18322 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18343 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18345 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18445 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18518 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18535 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18535 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18537 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18544 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18559 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18567 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18573 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18607 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18617 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18629 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18713 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18719 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18728 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18800 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18802 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18811 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18836 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18867 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18933 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18953 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18966 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18977 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18978 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18984 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19034 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19035 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19041 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19065 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19074 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19105 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19112 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19115 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19122 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19140 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19144 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19168 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19175 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19180 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19181 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19365 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19378 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19428 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19436 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19452 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19486 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19504 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19505 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19512 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19518 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19530 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19535 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19550 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19569 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19590 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19640 | 10 | — | 0290-3d-plot-1.js |
| labText | 19651 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19654 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19655 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19666 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19681 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19686 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19705 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19720 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19749 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19751 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19753 | 1 | — | 0290-3d-plot-1.js |
| digits | 19755 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19765 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19769 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19776 | 29 | — | 0290-3d-plot-1.js |
| digText | 19806 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19815 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19817 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19819 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19823 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19835 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19915 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19924 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19940 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19947 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20120 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20147 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20176 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20197 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20209 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20222 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20235 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20293 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20296 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20325 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20403 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20434 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20475 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20520 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20527 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20533 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20542 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20547 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20553 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20554 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20555 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20559 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20560 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20561 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20569 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20621 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20645 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20702 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20732 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20763 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20787 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20794 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20849 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20856 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21067 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21086 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21129 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21132 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21133 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21135 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21139 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21145 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21260 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21309 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21329 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21464 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21477 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21534 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21655 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21820 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21863 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22063 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22084 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22086 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22097 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22116 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22147 | 1 | — | 0310-3d-plot-3.js |
| pp | 22149 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22152 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22159 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22169 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22176 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22214 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22254 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22262 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22269 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22299 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22301 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22308 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22325 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22339 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22414 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22529 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22599 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22628 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22681 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22706 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22765 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22777 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23029 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23033 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23816 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23829 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23850 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23881 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24101 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24102 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24104 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24113 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24114 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24116 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24119 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24120 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24126 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24137 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24138 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24151 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24184 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24198 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24218 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24241 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24265 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24286 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24301 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24321 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24347 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24358 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24382 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24395 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24421 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24958 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24964 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24966 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24985 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25043 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25047 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25053 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25061 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25073 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25279 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25282 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25285 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25286 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25287 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25313 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25320 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25332 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25341 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25361 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25384 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25390 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25394 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25413 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25451 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25495 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25529 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25531 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25532 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25538 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25540 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25552 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25565 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25577 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25588 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25607 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25620 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25642 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25649 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25661 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25666 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25711 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25739 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25754 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25791 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25859 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26079 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26104 | 14 | — | 0380-user-definitions.js |
| noteNames | 26119 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26138 | 8 | — | 0380-user-definitions.js |
| noArgument | 26147 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26148 | 27 | — | 0380-user-definitions.js |
| renameDef | 26179 | 9 | — | 0380-user-definitions.js |
| defsNow | 26189 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26195 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26211 | 1 | — | 0380-user-definitions.js |
| openDefs | 26212 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26358 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26366 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26385 | 9 | — | 0390-exchange-rates.js |
| openRates | 26394 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26428 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26438 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26439 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26448 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26459 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26469 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26513 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26534 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26546 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26559 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26572 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26573 | 28 | — | 0400-history-search-selection.js |
| selKey | 26606 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26607 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26631 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26656 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26664 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26693 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26701 | 12 | — | 0400-history-search-selection.js |
| selMore | 26713 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26786 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26791 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26803 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26804 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26820 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26829 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26854 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26879 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26893 | 7 | — | 0410-memory-keys.js |
| showMemory | 26900 | 10 | — | 0410-memory-keys.js |
| memOp | 26916 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26933 | 3 | — | 0410-memory-keys.js |
| memAdd | 26938 | 23 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27000 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27005 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27022 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27032 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27038 | 5 | — | 0420-what-is-new.js |
| closeNews | 27045 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27046 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27097 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27120 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27121 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27124 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27135 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27137 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27166 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27176 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27181 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27190 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27240 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27242 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27258 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27267 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27276 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27294 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27316 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27334 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27343 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27360 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27363 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27369 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27378 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27388 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27399 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27423 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27444 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27445 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27459 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27465 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27471 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27486 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27590 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27597 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27625 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27631 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27640 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27647 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27654 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27656 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27662 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27667 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27672 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27673 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27674 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27683 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27688 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27699 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27706 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27730 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27733 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27750 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27781 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27788 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27791 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27794 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27798 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27809 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27828 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28047 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28065 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28067 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28075 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28078 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28087 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28094 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28101 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28129 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28130 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28134 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28146 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28160 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28222 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28255 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28343 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28356 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28389 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28453 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28455 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28493 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28500 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28502 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28503 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28505 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28505 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28507 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28509 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28512 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28516 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28516 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28518 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28519 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28520 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28522 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28524 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28537 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28541 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28542 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28546 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28605 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28615 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28625 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28723 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28797 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28846 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28920 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28960 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28966 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29024 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29031 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29033 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29053 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29054 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29055 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29057 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29060 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29061 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29107 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29122 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29126 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29132 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29138 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29184 | 1 | — | 0450-conversion.js |
| fuelFrom | 29185 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29188 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29207 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29209 | 5 | — | 0460-statistics-1.js |
| statNum | 29215 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29230 | 5 | — | 0460-statistics-1.js |
| statVal | 29239 | 4 | — | 0460-statistics-1.js |
| statPlain | 29251 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29262 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29274 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29286 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29299 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29306 | 4 | — | 0460-statistics-1.js |
| statMedian | 29316 | 1 | — | 0460-statistics-1.js |
| statSum | 29320 | 5 | — | 0460-statistics-1.js |
| statOne | 29326 | 17 | — | 0460-statistics-1.js |
| allSame | 29346 | 1 | — | 0460-statistics-1.js |
| statLine | 29349 | 17 | — | 0460-statistics-1.js |
| statR2 | 29368 | 10 | — | 0460-statistics-1.js |
| statModels | 29379 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29496 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29509 | 21 | — | 0460-statistics-1.js |
| slipKey | 29558 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29560 | 155 | — | 0460-statistics-1.js |
| importDecode | 29730 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29747 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29768 | 7 | — | 0460-statistics-1.js |
| importParse | 29776 | 33 | — | 0460-statistics-1.js |
| importFailText | 29809 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29820 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29835 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29910 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29934 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29940 | 2 | — | 0460-statistics-1.js |
| noteWord | 29944 | 1 | — | 0460-statistics-1.js |
| noteUses | 29946 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29960 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30634 | 9 | — | 0460-statistics-1.js |
| DISTS | 30644 | 7 | — | 0460-statistics-1.js |
| distCheck | 30653 | 7 | — | 0460-statistics-1.js |
| distPdf | 30661 | 14 | — | 0460-statistics-1.js |
| distMoments | 30696 | 7 | — | 0470-statistics-2.js |
| distRange | 30703 | 8 | — | 0470-statistics-2.js |
| distExpr | 30717 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30734 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30777 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30805 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30821 | 8 | — | 0470-statistics-2.js |
| tickNum | 30829 | 1 | — | 0470-statistics-2.js |
| binStep | 30833 | 10 | — | 0470-statistics-2.js |
| statPoly | 30844 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30865 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30867 | 1 | — | 0470-statistics-2.js |
| statsNow | 30873 | 1 | — | 0470-statistics-2.js |
| statsWith | 30880 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30892 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30915 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30929 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31667 | 5 | — | 0470-statistics-2.js |
| convertPane | 31674 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31681 | 209 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32096 | 1 | — | 0480-tools-1.js |
| toolMatches | 32097 | 6 | — | 0480-tools-1.js |
| toolTexts | 32108 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32121 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32130 | 4 | — | 0480-tools-1.js |
| toolMoment | 32139 | 1 | — | 0480-tools-1.js |
| toolCopy | 32140 | 1 | — | 0480-tools-1.js |
| toolKeep | 32141 | 1 | — | 0480-tools-1.js |
| toolMemo | 32143 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32144 | 1 | — | 0480-tools-1.js |
| itApi | 32145 | 8 | — | 0480-tools-1.js |
| loadCAD | 32154 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32160 | 4 | — | 0480-tools-1.js |
| cadApi | 32164 | 12 | — | 0480-tools-1.js |
| openCAD | 32176 | 4 | — | 0480-tools-1.js |
| pickCad | 32182 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32207 | 8 | — | 0480-tools-1.js |
| cadArrived | 32215 | 26 | — | 0480-tools-1.js |
| loadAR | 32242 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32245 | 4 | — | 0480-tools-1.js |
| arApi | 32251 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32258 | 3 | — | 0480-tools-1.js |
| loadTech | 32264 | 4 | — | 0480-tools-1.js |
| jsonOf | 32268 | 1 | — | 0480-tools-1.js |
| techApi | 32269 | 23 | — | 0480-tools-1.js |
| openTech | 32292 | 3 | — | 0480-tools-1.js |
| addToolLine | 32297 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32311 | 1 | — | 0480-tools-1.js |
| itKindOf | 32316 | 15 | — | 0480-tools-1.js |
| itWork | 32331 | 4 | — | 0480-tools-1.js |
| itPreview | 32336 | 8 | — | 0480-tools-1.js |
| itCommit | 32345 | 8 | — | 0480-tools-1.js |
| updateItBand | 32356 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32372 | 3 | — | 0480-tools-1.js |
| useTool | 32375 | 11 | — | 0480-tools-1.js |
| toolRow | 32386 | 5 | — | 0480-tools-1.js |
| openTools | 32391 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32457 | 2 | — | 0480-tools-1.js |
| PV | 32460 | 23 | — | 0480-tools-1.js |
| PHYS | 32485 | 144 | — | 0480-tools-1.js |
| sigDigits | 32630 | 8 | — | 0480-tools-1.js |
| sigRound | 32640 | 13 | — | 0480-tools-1.js |
| unitShow | 32654 | 1 | — | 0480-tools-1.js |
| supNum | 32655 | 1 | — | 0480-tools-1.js |
| unitDim | 32658 | 8 | — | 0480-tools-1.js |
| closedExpr | 32669 | 1 | — | 0480-tools-1.js |
| physValue | 32670 | 16 | — | 0480-tools-1.js |
| physParse | 32687 | 6 | — | 0480-tools-1.js |
| physSolve | 32694 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 32736 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 32931 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32932 | 1 | — | 0480-tools-1.js |
| prRng | 32935 | 5 | — | 0480-tools-1.js |
| prGcd | 32940 | 1 | — | 0480-tools-1.js |
| prQ | 32941 | 1 | — | 0480-tools-1.js |
| prQtext | 32942 | 1 | — | 0480-tools-1.js |
| prPoly | 32945 | 9 | — | 0480-tools-1.js |
| prMake | 32955 | 75 | — | 0480-tools-1.js |
| prSteps | 33031 | 1 | — | 0480-tools-1.js |
| prAsk | 33032 | 6 | — | 0480-tools-1.js |
| prAnswer | 33039 | 8 | — | 0480-tools-1.js |
| prParts | 33048 | 7 | — | 0480-tools-1.js |
| prJudge | 33056 | 23 | — | 0480-tools-1.js |
| prHint | 33080 | 11 | — | 0480-tools-1.js |
| prRedo | 33091 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33092 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33093 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33097 | 2 | — | 0480-tools-1.js |
| prIsIT | 33099 | 1 | — | 0480-tools-1.js |
| prSub | 33100 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33101 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33102 | 76 | — | 0480-tools-1.js |
| prAskIT | 33178 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33204 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33216 | 18 | — | 0480-tools-1.js |
| prHintIT | 33235 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33263 | 32 | — | 0480-tools-1.js |
| itGoName | 33411 | 6 | — | 0490-tools-2.js |
| itGo | 33417 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33422 | 23 | — | 0490-tools-2.js |
| openITIndex | 33445 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33459 | 13 | — | 0490-tools-2.js |
| prPrint | 33472 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33482 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33592 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33676 | 1 | — | 0490-tools-2.js |
| cardOf | 33685 | 1 | — | 0490-tools-2.js |
| levelName | 33686 | 1 | — | 0490-tools-2.js |
| openLearn | 33687 | 30 | — | 0490-tools-2.js |
| cardGraph | 33718 | 34 | — | 0490-tools-2.js |
| cardExample | 33756 | 18 | — | 0490-tools-2.js |
| cardSection | 33774 | 1 | — | 0490-tools-2.js |
| symLearned | 33791 | 1 | — | 0490-tools-2.js |
| symDictInto | 33792 | 26 | — | 0490-tools-2.js |
| symExample | 33822 | 7 | — | 0490-tools-2.js |
| symSlider | 33830 | 25 | — | 0490-tools-2.js |
| openSymCard | 33856 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33883 | 33 | — | 0490-tools-2.js |
| openCard | 33917 | 34 | — | 0490-tools-2.js |
| autoArgs | 33952 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33962 | 27 | — | 0490-tools-2.js |
| keyWhere | 33993 | 8 | — | 0490-tools-2.js |
| howShown | 34001 | 1 | — | 0490-tools-2.js |
| howGo | 34002 | 1 | — | 0490-tools-2.js |
| howRow | 34003 | 9 | — | 0490-tools-2.js |
| cardForLine | 34013 | 24 | — | 0490-tools-2.js |
| cardKeys | 34038 | 1 | — | 0490-tools-2.js |
| cardHow | 34043 | 7 | — | 0490-tools-2.js |
| lsE | 34051 | 1 | — | 0490-tools-2.js |
| lsS | 34052 | 1 | — | 0490-tools-2.js |
| ownText | 34054 | 1 | — | 0490-tools-2.js |
| lessonFill | 34065 | 10 | — | 0490-tools-2.js |
| prHow | 34077 | 1 | — | 0490-tools-2.js |
| unitSheet | 34080 | 10 | — | 0490-tools-2.js |
| newestLine | 34093 | 1 | — | 0490-tools-2.js |
| openToolId | 34094 | 1 | — | 0490-tools-2.js |
| open3dTry | 34095 | 7 | — | 0490-tools-2.js |
| needLine | 34102 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34103 | 36 | — | 0490-tools-2.js |
| openAppCard | 34139 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34158 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34163 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34171 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34183 | 8 | — | 0500-lists.js |
| openLists | 34191 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34201 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34268 | 2 | — | 0510-result-actions.js |
| copyActs | 34270 | 1 | — | 0510-result-actions.js |
| valueSheet | 34271 | 6 | — | 0510-result-actions.js |
| resultSheet | 34285 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34298 | 7 | — | 0510-result-actions.js |
| keepResult | 34312 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34486 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34694 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34734 | 1 | — | 0520-settings.js |
| updateChips | 34735 | 14 | — | 0520-settings.js |
| fitBar | 34755 | 8 | — | 0520-settings.js |
| fitEntry | 34777 | 12 | — | 0520-settings.js |
| fieldInSight | 34790 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34800 | 10 | — | 0520-settings.js |
| precisionSheet | 34811 | 14 | — | 0520-settings.js |
| cycle | 34825 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34851 | 5 | — | 0530-about.js |
| shareApp | 34857 | 6 | — | 0530-about.js |
| sendFeedback | 34865 | 9 | — | 0530-about.js |
| openAbout | 34874 | 51 | — | 0530-about.js |
| loadLicenses | 34926 | 10 | — | 0530-about.js |
| openLicenses | 34936 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34966 | 1 | — | 0540-pro.js |
| proPrompt | 34972 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35009 | 5 | — | 0540-pro.js |
| openTerms | 35017 | 1 | — | 0540-pro.js |
| cautionLine | 35023 | 4 | — | 0540-pro.js |
| joinSentences | 35028 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35033 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35045 | 1 | — | 0540-pro.js |
| PRO_LINE | 35047 | 24 | — | 0540-pro.js |
| PRO_INFO | 35072 | 32 | — | 0540-pro.js |
| proFeatures | 35108 | 7 | — | 0540-pro.js |
| proIco | 35138 | 6 | — | 0540-pro.js |
| freeFeatures | 35145 | 6 | — | 0540-pro.js |
| openPro | 35151 | 7 | — | 0540-pro.js |
| proStrip | 35162 | 18 | — | 0540-pro.js |
| fillPro | 35180 | 78 | — | 0540-pro.js |
| buyPro | 35258 | 4 | — | 0540-pro.js |
| restorePro | 35262 | 5 | — | 0540-pro.js |
| proChanged | 35268 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35284 | 30 | — | 0550-export.js |
| plainNumber | 35319 | 4 | — | 0550-export.js |
| clearHistImport | 35331 | 4 | histImport | 0550-export.js |
| importHistory | 35335 | 6 | histImport | 0550-export.js |
| csvContext | 35356 | 6 | — | 0550-export.js |
| readContext | 35362 | 13 | — | 0550-export.js |
| mapSnapshot | 35375 | 1 | — | 0550-export.js |
| fitFormOk | 35380 | 1 | — | 0550-export.js |
| histArith | 35381 | 1 | — | 0550-export.js |
| histValueOk | 35382 | 1 | — | 0550-export.js |
| saysExact | 35385 | 1 | — | 0550-export.js |
| keptValueOk | 35386 | 1 | — | 0550-export.js |
| histDec | 35394 | 1 | — | 0550-export.js |
| histKindCell | 35402 | 1 | — | 0550-export.js |
| histValueCell | 35409 | 1 | — | 0550-export.js |
| histSolFits | 35412 | 9 | — | 0550-export.js |
| histValueFits | 35424 | 21 | — | 0550-export.js |
| histToolFromFile | 35449 | 15 | — | 0550-export.js |
| exprForm | 35468 | 1 | — | 0550-export.js |
| histKeyExpr | 35469 | 1 | — | 0550-export.js |
| histFromComma | 35471 | 7 | — | 0550-export.js |
| histFromFile | 35482 | 6 | — | 0550-export.js |
| histExprFromFile | 35491 | 4 | — | 0550-export.js |
| histMinute | 35497 | 1 | — | 0550-export.js |
| histFileSame | 35510 | 23 | — | 0550-export.js |
| histAnswerKey | 35536 | 6 | — | 0550-export.js |
| histSameLine | 35545 | 2 | — | 0550-export.js |
| renumberRead | 35551 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35566 | 6 | — | 0550-export.js |
| parseHistoryFile | 35573 | 92 | — | 0550-export.js |
| histCsvKey | 35690 | 1 | — | 0550-export.js |
| readHistoryFile | 35699 | 85 | histPinned | 0550-export.js |
| historyFileText | 35788 | 1 | — | 0550-export.js |
| exportHistory | 35791 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35822 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35827 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35835 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35845 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35851 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35860 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35878 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35908 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35931 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35938 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35973 | 7 | — | 0570-back-pause.js |
| resetKeys | 35984 | 5 | — | 0570-back-pause.js |
| resetSheet | 35989 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36014 | 12 | — | 0570-back-pause.js |
| undoReady | 36028 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36032 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36034 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36037 | 7 | — | 0570-back-pause.js |
| resetAll | 36044 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36074 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36083 | 23 | — | 0570-back-pause.js |
| defsOf | 36106 | 1 | — | 0570-back-pause.js |
| namesGone | 36108 | 10 | — | 0570-back-pause.js |
| putBackLater | 36121 | 7 | — | 0570-back-pause.js |
| lostSheet | 36130 | 10 | — | 0570-back-pause.js |
| resetUndo | 36140 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36201 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36210 | 4 | — | 0570-back-pause.js |
| plainObj | 36214 | 1 | — | 0570-back-pause.js |
| keptInner | 36216 | 1 | — | 0570-back-pause.js |
| nameOk | 36218 | 1 | — | 0570-back-pause.js |
| textOk | 36219 | 1 | — | 0570-back-pause.js |
| defVarOk | 36220 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36221 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36224 | 2 | — | 0570-back-pause.js |
| backupValue | 36227 | 57 | — | 0570-back-pause.js |
| backupCheck | 36287 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36336 | 4 | — | 0570-back-pause.js |
| utf8Size | 36361 | 10 | — | 0570-back-pause.js |
| megabytes | 36371 | 1 | — | 0570-back-pause.js |
| groupedInt | 36372 | 1 | — | 0570-back-pause.js |
| backupOver | 36374 | 35 | — | 0570-back-pause.js |
| backupData | 36410 | 24 | — | 0570-back-pause.js |
| backupExport | 36434 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36471 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36485 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36503 | 13 | — | 0570-back-pause.js |
| backupArrived | 36517 | 7 | — | 0570-back-pause.js |
| backupSheet | 36525 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36555 | 1 | — | 0570-back-pause.js |
| defineEach | 36557 | 13 | — | 0570-back-pause.js |
| backupApply | 36570 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36621 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36622 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36655 | 3 | — | 0580-boot.js |
| activeSkin | 36658 | 1 | — | 0580-boot.js |
| skinFace | 36660 | 6 | — | 0580-boot.js |
| openSettingAt | 36667 | 8 | — | 0580-boot.js |
| openThemes | 36676 | 5 | — | 0580-boot.js |
| closeSkinTip | 36686 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36687 | 21 | skinTip | 0580-boot.js |
| tellBars | 36711 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36721 | 7 | — | 0580-boot.js |
| addKeyHint | 36729 | 4 | — | 0580-boot.js |
| syncKeyHints | 36733 | 6 | — | 0580-boot.js |
| fitKeyHints | 36741 | 13 | — | 0580-boot.js |
| applyTheme | 36755 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36786 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36810 | 20 | — | 0580-boot.js |
| chooseLanguage | 36833 | 5 | — | 0580-boot.js |
| langAutoLabel | 36839 | 5 | — | 0580-boot.js |
| langAutoNote | 36844 | 1 | — | 0580-boot.js |
| setLanguage | 36845 | 25 | — | 0580-boot.js |
| boot | 36894 | 29 | — | 0580-boot.js |
| startupMark | 36928 | 8 | — | 0580-boot.js |
| startEngine | 36936 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
