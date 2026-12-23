# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,611、ページの関数の一番上の関数 1,601、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22787 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30595 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29624 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24173 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5140 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22531 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27482 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25601 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34104 | 205 | settings | 0520-settings.js |
| openPlot | 13419 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16337 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24818 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21617 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32353 | 193 | tools | 0480-tools-1.js |
| openWhole | 8874 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18931 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31333 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20610 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19697 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16560 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21409 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29224 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11187 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25910 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32107 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17125 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16082 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15836 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14121 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21083 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11349 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1680 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2671 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27716 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1554 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10610 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1687 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2177 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2412 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26083 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8008 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2636 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26211 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29497 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1684 | 46 | 2 | keepLine, releaseKept |
| histSel | 1662 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1689 | 7 | 2 | liveCell, liveCellOff |
| page | 1971 | 7 | 2 | setPage, settingsChanged |
| sugData | 12263 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36239 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1662 | 4 | 2 | closeNews, showNews |
| memory | 1664 | 4 | 2 | memAdd, memOp |
| fromBand | 1690 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 535 | 3 | 2 | ansAgain, ansBack |
| committing | 5117 | 3 | 2 | commit, commitWork |
| stopping | 5117 | 3 | 2 | commit, commitWork |
| skinTip | 36304 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1662 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1689 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1760 | 2 | 2 | autoFold, foldKeys |
| refitT | 750 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 831 | 1 | 2 | openSettings, saveSettings |
| livePending | 1688 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5117 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11722 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12263 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34925 | 1 | 2 | clearHistImport, importHistory |
| S | 799 | 80 | 1 | openSettings |
| NF | 870 | 45 | 1 | applyNumFmt |
| commaMode | 870 | 35 | 1 | applyNumFmt |
| engineReady | 3231 | 11 | 1 | startEngine |
| ansNos | 1571 | 8 | 1 | setAnsNos |
| PRO | 1121 | 6 | 1 | proChanged |
| keysFolded | 2221 | 6 | 1 | foldKeys |
| dualKeys | 2177 | 5 | 1 | applyDualKeys |
| histTouching | 1703 | 4 | 1 | histTouchEnd |
| rpnKeys | 2130 | 4 | 1 | buildKeypad |
| digitsSeen | 26926 | 4 | 1 | digitsMark |
| histReveal | 1693 | 3 | 1 | revealHistLine |
| pinch | 1820 | 3 | 1 | bindPinch |
| engineName | 34438 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 545 | 2 | 1 | setAnsFromPage |
| liveRes | 1688 | 2 | 1 | showPreview |
| progEl | 2349 | 2 | 1 | progBand |
| previewTimer | 3231 | 2 | 1 | exprChanged |
| busyTimer | 5117 | 2 | 1 | commitWork |
| flashTimer | 5414 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 750 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 551 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 728 | 1 | — | 0040-settings.js |
| clampText | 729 | 1 | — | 0040-settings.js |
| textFactor | 730 | 1 | — | 0040-settings.js |
| textScale | 731 | 1 | — | 0040-settings.js |
| histScale | 732 | 1 | — | 0040-settings.js |
| wrapMode | 740 | 1 | — | 0040-settings.js |
| wrapChars | 741 | 1 | — | 0040-settings.js |
| applyWrap | 742 | 5 | — | 0040-settings.js |
| applyTextSize | 751 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 767 | 5 | refitT | 0040-settings.js |
| setTextFactor | 774 | 8 | — | 0040-settings.js |
| saveSettings | 832 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 852 | 4 | — | 0050-number-format.js |
| localeFormat | 859 | 11 | — | 0050-number-format.js |
| groupLike | 877 | 14 | — | 0050-number-format.js |
| applyNumFmt | 892 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 924 | 14 | — | 0050-number-format.js |
| isDigit | 938 | 1 | — | 0050-number-format.js |
| ungroupDots | 944 | 5 | — | 0050-number-format.js |
| toInternal | 949 | 10 | — | 0050-number-format.js |
| basedPoint | 960 | 1 | — | 0050-number-format.js |
| toDisplay | 962 | 8 | — | 0050-number-format.js |
| mathSource | 987 | 13 | — | 0050-number-format.js |
| commaMath | 1001 | 17 | — | 0050-number-format.js |
| decSign | 1019 | 1 | — | 0050-number-format.js |
| digitSpaces | 1031 | 22 | — | 0050-number-format.js |
| groupedRun | 1056 | 11 | — | 0050-number-format.js |
| barsProblem | 1070 | 5 | — | 0050-number-format.js |
| formatProblem | 1076 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1122 | 8 | — | 0060-pro.js |
| proOffered | 1130 | 1 | — | 0060-pro.js |
| hasPro | 1131 | 1 | — | 0060-pro.js |
| proGate | 1202 | 6 | — | 0060-pro.js |
| maxPrecision | 1208 | 1 | — | 0060-pro.js |
| try3dLeft | 1218 | 4 | — | 0060-pro.js |
| can3d | 1222 | 1 | — | 0060-pro.js |
| may3d | 1224 | 1 | — | 0060-pro.js |
| open3dOk | 1226 | 6 | — | 0060-pro.js |
| startTry3d | 1232 | 6 | — | 0060-pro.js |
| endTry3d | 1239 | 7 | — | 0060-pro.js |
| showTry3d | 1246 | 1 | — | 0060-pro.js |
| trycadLeft | 1251 | 1 | — | 0060-pro.js |
| trycadMark | 1255 | 1 | — | 0060-pro.js |
| trycadWasOn | 1256 | 1 | — | 0060-pro.js |
| cadOk | 1257 | 12 | — | 0060-pro.js |
| endTrycad | 1269 | 6 | — | 0060-pro.js |
| left3d | 1277 | 6 | — | 0060-pro.js |
| reviewApi | 1307 | 4 | — | 0060-pro.js |
| reviewRec | 1311 | 1 | — | 0060-pro.js |
| installTime | 1319 | 6 | — | 0060-pro.js |
| reviewWhy | 1326 | 22 | — | 0060-pro.js |
| reviewMoment | 1349 | 6 | — | 0060-pro.js |
| askReview | 1355 | 6 | — | 0060-pro.js |
| reviewNote | 1361 | 1 | — | 0060-pro.js |
| noteUse | 1367 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1372 | 9 | — | 0060-pro.js |
| reviewDone | 1382 | 7 | — | 0060-pro.js |
| decimalsOnly | 1396 | 1 | — | 0060-pro.js |
| optsFor | 1397 | 4 | — | 0060-pro.js |
| addNotes | 1404 | 4 | — | 0060-pro.js |
| exactBeside | 1411 | 4 | — | 0060-pro.js |
| plainerForms | 1415 | 16 | — | 0060-pro.js |
| engineOpts | 1431 | 7 | — | 0060-pro.js |
| timeLimit | 1461 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1479 | 14 | — | 0070-history.js |
| histLineCheck | 1519 | 16 | — | 0070-history.js |
| validAnsNo | 1535 | 1 | — | 0070-history.js |
| histNoOf | 1553 | 1 | — | 0070-history.js |
| numberLines | 1556 | 6 | histNo | 0070-history.js |
| ansSkip | 1570 | 1 | — | 0070-history.js |
| setAnsNos | 1579 | 4 | ansNos | 0070-history.js |
| ansOf | 1585 | 13 | — | 0070-history.js |
| ansFollowHistory | 1600 | 12 | — | 0070-history.js |
| ansNowIndex | 1613 | 6 | — | 0070-history.js |
| toAsk | 1634 | 1 | — | 0070-history.js |
| askUses | 1635 | 16 | — | 0070-history.js |
| saveHistoryNow | 1652 | 1 | — | 0070-history.js |
| trimHistory | 1655 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1714 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1720 | 1 | — | 0080-elements-1.js |
| histUser | 1721 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1722 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1748 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1763 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1774 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1796 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1802 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1821 | 1 | — | 0080-elements-1.js |
| pinchApply | 1824 | 9 | — | 0080-elements-1.js |
| freezeLong | 1837 | 9 | — | 0080-elements-1.js |
| thawLong | 1846 | 1 | — | 0080-elements-1.js |
| bindPinch | 1847 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1957 | 1 | — | 0080-elements-1.js |
| makeKey | 1996 | 44 | — | 0080-elements-1.js |
| bindPress | 2043 | 26 | — | 0080-elements-1.js |
| openVarPop | 2072 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2086 | 1 | — | 0080-elements-1.js |
| symPage | 2090 | 23 | — | 0080-elements-1.js |
| symFields | 2114 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2131 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2179 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2202 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2203 | 12 | — | 0080-elements-1.js |
| foldKeys | 2222 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2238 | 35 | — | 0080-elements-1.js |
| setPage | 2273 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2286 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2299 | 9 | — | 0080-elements-1.js |
| progOn | 2319 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2320 | 4 | — | 0080-elements-1.js |
| progType | 2325 | 7 | — | 0080-elements-1.js |
| progInt | 2333 | 5 | — | 0080-elements-1.js |
| progParts | 2338 | 11 | — | 0080-elements-1.js |
| progBand | 2350 | 10 | progEl | 0080-elements-1.js |
| progSave | 2360 | 1 | — | 0080-elements-1.js |
| rpnClean | 2376 | 9 | — | 0080-elements-1.js |
| rpnItem | 2386 | 8 | — | 0080-elements-1.js |
| rpnLine | 2395 | 1 | — | 0080-elements-1.js |
| rpnFill | 2397 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2404 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2411 | 1 | — | 0080-elements-1.js |
| rpnSave | 2413 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2414 | 1 | — | 0080-elements-1.js |
| rpnKey | 2418 | 7 | — | 0080-elements-1.js |
| rpnArg | 2428 | 14 | — | 0080-elements-1.js |
| rpnWork | 2445 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2455 | 1 | — | 0080-elements-1.js |
| rpnTake | 2456 | 15 | — | 0080-elements-1.js |
| rpnOp | 2471 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2496 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2507 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2518 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2524 | 7 | — | 0080-elements-1.js |
| rpnShown | 2535 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2548 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2579 | 6 | — | 0080-elements-1.js |
| progRefresh | 2586 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2591 | 37 | — | 0080-elements-1.js |
| offerUndo | 2637 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2642 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2660 | 8 | — | 0080-elements-1.js |
| tgt | 2672 | 1 | — | 0080-elements-1.js |
| targetChanged | 2673 | 1 | — | 0080-elements-1.js |
| boxSelected | 2675 | 1 | — | 0080-elements-1.js |
| insert | 2676 | 32 | — | 0080-elements-1.js |
| naturalKey | 2713 | 17 | — | 0080-elements-1.js |
| naturalMove | 2732 | 11 | — | 0080-elements-1.js |
| mlOn | 2750 | 1 | — | 0080-elements-1.js |
| mlSetup | 2761 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2790 | 1 | — | 0080-elements-1.js |
| mlFromField | 2793 | 12 | — | 0080-elements-1.js |
| mlChanged | 2806 | 12 | — | 0080-elements-1.js |
| mlWords | 2819 | 5 | — | 0080-elements-1.js |
| mlTeX | 2829 | 15 | — | 0080-elements-1.js |
| mlInsert | 2845 | 11 | — | 0080-elements-1.js |
| mlAction | 2857 | 9 | — | 0080-elements-1.js |
| action | 2866 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2956 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3074 | 14 | — | 0080-elements-1.js |
| autosize | 3088 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3110 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3117 | 15 | — | 0080-elements-1.js |
| revealX | 3132 | 15 | — | 0080-elements-1.js |
| focusExpr | 3147 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3165 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3198 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3214 | 7 | — | 0090-elements-2.js |
| normalizeField | 3221 | 7 | — | 0090-elements-2.js |
| noteField | 3238 | 9 | — | 0090-elements-2.js |
| stepField | 3247 | 13 | — | 0090-elements-2.js |
| syncTyping | 3262 | 1 | — | 0090-elements-2.js |
| exprChanged | 3263 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3284 | 1 | — | 0090-elements-2.js |
| asRead | 3285 | 1 | — | 0090-elements-2.js |
| treeProblem | 3287 | 16 | — | 0090-elements-2.js |
| isOpen | 3304 | 1 | — | 0090-elements-2.js |
| updateMathView | 3308 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3338 | 8 | — | 0090-elements-2.js |
| mathMarks | 3349 | 9 | — | 0090-elements-2.js |
| naturalSource | 3361 | 8 | — | 0090-elements-2.js |
| revealAt | 3369 | 10 | — | 0090-elements-2.js |
| revealIn | 3380 | 5 | — | 0090-elements-2.js |
| inputNotes | 3417 | 74 | — | 0090-elements-2.js |
| withNotes | 3492 | 10 | — | 0090-elements-2.js |
| previewFor | 3504 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3531 | 9 | — | 0090-elements-2.js |
| previewRefs | 3543 | 9 | — | 0090-elements-2.js |
| runPreview | 3552 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3589 | 16 | — | 0090-elements-2.js |
| shownText | 3606 | 6 | — | 0090-elements-2.js |
| displayResult | 3612 | 6 | — | 0090-elements-2.js |
| copyResultText | 3620 | 5 | — | 0090-elements-2.js |
| latexOf | 3628 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3662 | 20 | — | 0090-elements-2.js |
| ungroupText | 3684 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3690 | 4 | — | 0090-elements-2.js |
| resultText | 3694 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3705 | 40 | — | 0090-elements-2.js |
| supText | 3758 | 1 | — | 0090-elements-2.js |
| topApprox | 3760 | 13 | — | 0090-elements-2.js |
| resultLines | 3774 | 7 | — | 0090-elements-2.js |
| hasUnits | 3782 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3788 | 7 | — | 0090-elements-2.js |
| numberNodes | 3798 | 41 | — | 0090-elements-2.js |
| plainInto | 3840 | 14 | — | 0090-elements-2.js |
| groupText | 3860 | 14 | — | 0090-elements-2.js |
| mathWords | 3878 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3942 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3973 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4010 | 7 | — | 0090-elements-2.js |
| showResult | 4017 | 20 | — | 0090-elements-2.js |
| showReply | 4037 | 1 | — | 0090-elements-2.js |
| fitLines | 4040 | 27 | — | 0090-elements-2.js |
| isMathWord | 4070 | 1 | — | 0090-elements-2.js |
| mathResult | 4073 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4214 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4215 | 6 | — | 0090-elements-2.js |
| endsOpen | 4222 | 1 | — | 0090-elements-2.js |
| localMessage | 4223 | 13 | — | 0090-elements-2.js |
| sayable | 4244 | 1 | — | 0090-elements-2.js |
| POLE | 4245 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4246 | 1 | — | 0090-elements-2.js |
| typedCall | 4248 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4252 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4263 | 1 | — | 0100-giac-1.js |
| casKind | 4267 | 4 | — | 0100-giac-1.js |
| casUnsolved | 4272 | 7 | — | 0100-giac-1.js |
| typedDecimal | 4282 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4283 | 5 | — | 0100-giac-1.js |
| casAntiOdd | 4292 | 7 | — | 0100-giac-1.js |
| casHint | 4300 | 13 | — | 0100-giac-1.js |
| casLoad | 4316 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4320 | 9 | — | 0100-giac-1.js |
| casFailText | 4331 | 1 | — | 0100-giac-1.js |
| casPlain | 4338 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4339 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4344 | 6 | — | 0100-giac-1.js |
| casSame | 4352 | 5 | — | 0100-giac-1.js |
| casNum | 4373 | 6 | — | 0100-giac-1.js |
| casClose | 4381 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4386 | 1 | — | 0100-giac-1.js |
| listOf | 4387 | 1 | — | 0100-giac-1.js |
| casCheck | 4388 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4495 | 5 | — | 0100-giac-1.js |
| casDefinite | 4505 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4557 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4587 | 21 | — | 0100-giac-1.js |
| topSplit | 4609 | 9 | — | 0100-giac-1.js |
| casAngled | 4623 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4629 | 12 | — | 0100-giac-1.js |
| casSigned | 4644 | 9 | — | 0100-giac-1.js |
| casTry | 4653 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4788 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4809 | 57 | — | 0100-giac-1.js |
| topArgs | 4867 | 10 | — | 0100-giac-1.js |
| orderNote | 4881 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4884 | 1 | — | 0100-giac-1.js |
| engineForm | 4885 | 1 | — | 0100-giac-1.js |
| exactAgain | 4896 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4907 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4944 | 15 | — | 0100-giac-1.js |
| quantityName | 4959 | 1 | — | 0100-giac-1.js |
| dimText | 4961 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4973 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4978 | 25 | — | 0100-giac-1.js |
| showPreview | 5011 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5023 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5024 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5025 | 36 | — | 0100-giac-1.js |
| inchHint | 5064 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5075 | 1 | — | 0100-giac-1.js |
| symbolNote | 5078 | 20 | — | 0100-giac-1.js |
| inchNote | 5098 | 11 | — | 0100-giac-1.js |
| cutMessage | 5110 | 6 | — | 0100-giac-1.js |
| commit | 5128 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5140 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5408 | 1 | — | 0100-giac-1.js |
| keptStale | 5409 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5411 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5415 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5422 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5466 | 19 | — | 0100-giac-1.js |
| releaseKept | 5487 | 31 | kept | 0100-giac-1.js |
| keptCut | 5524 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5572 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5596 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5606 | 16 | — | 0100-giac-1.js |
| definitionMade | 5622 | 30 | — | 0100-giac-1.js |
| setInput | 5652 | 8 | — | 0100-giac-1.js |
| hasAns | 5666 | 1 | — | 0110-giac-2.js |
| ansResolved | 5667 | 13 | — | 0110-giac-2.js |
| ansAgain | 5685 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5709 | 7 | — | 0110-giac-2.js |
| announce | 5741 | 7 | — | 0110-giac-2.js |
| formBoxes | 5774 | 1 | — | 0110-giac-2.js |
| cfRow | 5776 | 1 | — | 0110-giac-2.js |
| cfCol | 5777 | 1 | — | 0110-giac-2.js |
| cfOp | 5778 | 1 | — | 0110-giac-2.js |
| cfBig | 5779 | 1 | — | 0110-giac-2.js |
| cfT | 5780 | 1 | — | 0110-giac-2.js |
| cfLbl | 5781 | 1 | — | 0110-giac-2.js |
| textWidth | 5881 | 1 | — | 0110-giac-2.js |
| cfTeX | 5883 | 1 | — | 0110-giac-2.js |
| renderTeX | 5884 | 4 | — | 0110-giac-2.js |
| scanBox | 5892 | 11 | — | 0110-giac-2.js |
| boxText | 5904 | 5 | — | 0110-giac-2.js |
| isName | 5909 | 1 | — | 0110-giac-2.js |
| asUnknown | 5912 | 5 | — | 0110-giac-2.js |
| formUnknown | 5920 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5922 | 9 | — | 0110-giac-2.js |
| formVar | 5932 | 5 | — | 0110-giac-2.js |
| formValue | 5937 | 10 | — | 0110-giac-2.js |
| eqNames | 5948 | 4 | — | 0110-giac-2.js |
| countEq | 5952 | 1 | — | 0110-giac-2.js |
| formProblems | 5954 | 36 | — | 0110-giac-2.js |
| formMissing | 5991 | 9 | — | 0110-giac-2.js |
| openForm | 6001 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6124 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6186 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6210 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6260 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6264 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6299 | 7 | — | 0110-giac-2.js |
| showCellPos | 6306 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6311 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6339 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6349 | 1 | — | 0110-giac-2.js |
| buildEquations | 6350 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6384 | 2 | — | 0110-giac-2.js |
| removeEquation | 6386 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6397 | 6 | — | 0110-giac-2.js |
| eqSide | 6404 | 5 | — | 0110-giac-2.js |
| solveExpr | 6409 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6423 | 4 | — | 0110-giac-2.js |
| closeForm | 6427 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6439 | 4 | — | 0110-giac-2.js |
| focusBox | 6446 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6455 | 11 | — | 0110-giac-2.js |
| formEnter | 6469 | 17 | — | 0110-giac-2.js |
| formChanged | 6486 | 67 | — | 0110-giac-2.js |
| revealResult | 6557 | 14 | — | 0110-giac-2.js |
| formInsert | 6572 | 17 | — | 0110-giac-2.js |
| formCalculate | 6589 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6622 | 8 | — | 0110-giac-2.js |
| formRestore | 6630 | 8 | — | 0110-giac-2.js |
| formRemember | 6639 | 19 | — | 0110-giac-2.js |
| keepDraft | 6661 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6666 | 5 | — | 0110-giac-2.js |
| formStep | 6672 | 14 | — | 0110-giac-2.js |
| formClear | 6686 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6697 | 23 | — | 0110-giac-2.js |
| matrixCells | 6721 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6731 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6744 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6761 | 11 | — | 0110-giac-2.js |
| pasteValue | 6774 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6782 | 10 | — | 0110-giac-2.js |
| pastedValues | 6793 | 12 | — | 0110-giac-2.js |
| pasteText | 6807 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6813 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6880 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6889 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6918 | 27 | — | 0110-giac-2.js |
| parseBlock | 6945 | 17 | — | 0110-giac-2.js |
| formPaste | 6962 | 42 | — | 0110-giac-2.js |
| splitTop | 7006 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7017 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7060 | 8 | — | 0110-giac-2.js |
| hasX | 7074 | 1 | — | 0110-giac-2.js |
| r6 | 7075 | 1 | — | 0110-giac-2.js |
| eqVars | 7076 | 4 | — | 0110-giac-2.js |
| formGraphable | 7080 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7100 | 11 | — | 0110-giac-2.js |
| around | 7111 | 1 | — | 0110-giac-2.js |
| pairText | 7112 | 1 | — | 0110-giac-2.js |
| formGraph | 7113 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7197 | 11 | — | 0120-giac-3.js |
| plotSystem | 7209 | 15 | — | 0120-giac-3.js |
| matrixRows | 7235 | 15 | — | 0120-giac-3.js |
| graphRoute | 7250 | 32 | — | 0120-giac-3.js |
| graphOf | 7282 | 23 | — | 0120-giac-3.js |
| graphLabel | 7306 | 2 | — | 0120-giac-3.js |
| plottable | 7313 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7322 | 1 | — | 0120-giac-3.js |
| beforeClose | 7324 | 4 | — | 0120-giac-3.js |
| selectBox | 7330 | 17 | — | 0120-giac-3.js |
| firstPart | 7349 | 5 | — | 0120-giac-3.js |
| referenceParts | 7367 | 1 | — | 0120-giac-3.js |
| referenceText | 7368 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7369 | 1 | — | 0120-giac-3.js |
| lineRefs | 7371 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7372 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7394 | 16 | — | 0120-giac-3.js |
| rowValue | 7440 | 7 | — | 0120-giac-3.js |
| insertText | 7450 | 7 | — | 0120-giac-3.js |
| wrapValue | 7457 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7471 | 7 | — | 0120-giac-3.js |
| roundHowText | 7479 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7485 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7510 | 4 | — | 0120-giac-3.js |
| halfUlp | 7515 | 6 | — | 0120-giac-3.js |
| keptValue | 7528 | 7 | — | 0120-giac-3.js |
| applyUnc | 7537 | 10 | — | 0120-giac-3.js |
| settlePM | 7551 | 1 | — | 0120-giac-3.js |
| settleUnc | 7556 | 21 | — | 0120-giac-3.js |
| pmRight | 7594 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7595 | 1 | — | 0120-giac-3.js |
| lossKind | 7596 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7611 | 1 | — | 0120-giac-3.js |
| lossFound | 7614 | 17 | — | 0120-giac-3.js |
| settleLoss | 7633 | 31 | — | 0120-giac-3.js |
| lossPreview | 7666 | 6 | — | 0120-giac-3.js |
| decParts | 7674 | 6 | — | 0120-giac-3.js |
| sigDigits | 7681 | 1 | — | 0120-giac-3.js |
| roundSig | 7683 | 12 | — | 0120-giac-3.js |
| decAgree | 7696 | 7 | — | 0120-giac-3.js |
| curPrecision | 7704 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7708 | 1 | — | 0120-giac-3.js |
| ansBack | 7724 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7742 | 1 | — | 0120-giac-3.js |
| bigGet | 7748 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7751 | 1 | — | 0120-giac-3.js |
| bigTried | 7752 | 1 | — | 0120-giac-3.js |
| hpGet | 7753 | 1 | — | 0120-giac-3.js |
| selUnc | 7757 | 5 | — | 0120-giac-3.js |
| lineUsable | 7763 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7765 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7769 | 5 | — | 0120-giac-3.js |
| refApprox | 7775 | 12 | — | 0120-giac-3.js |
| refineRefs | 7791 | 31 | — | 0120-giac-3.js |
| askExact | 7828 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7835 | 10 | — | 0120-giac-3.js |
| knowSure | 7847 | 17 | — | 0120-giac-3.js |
| sureRefs | 7865 | 1 | — | 0120-giac-3.js |
| lineAgain | 7871 | 1 | — | 0120-giac-3.js |
| bigExact | 7872 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7914 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7926 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7932 | 4 | — | 0120-giac-3.js |
| insertResult | 7937 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7975 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7984 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7986 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7992 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7993 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8001 | 1 | — | 0120-giac-3.js |
| renderHistory | 8009 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8048 | 4 | — | 0120-giac-3.js |
| drawOlder | 8052 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8067 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8071 | 12 | — | 0120-giac-3.js |
| historyItem | 8084 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8147 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8173 | 16 | — | 0120-giac-3.js |
| oneItems | 8195 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8196 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8197 | 11 | — | 0120-giac-3.js |
| oneLines | 8208 | 14 | — | 0120-giac-3.js |
| edgeFade | 8224 | 6 | — | 0120-giac-3.js |
| fadeSel | 8234 | 1 | — | 0120-giac-3.js |
| fadesIn | 8235 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8248 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8257 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8283 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8334 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8335 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8343 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8377 | 92 | — | 0120-giac-3.js |
| functionOfX | 8472 | 8 | — | 0120-giac-3.js |
| outerParens | 8481 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8500 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8559 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8569 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8579 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8592 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8596 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8608 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8621 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8624 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8644 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8650 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8651 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8658 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8687 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8688 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8692 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8712 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8827 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8874 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9063 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9128 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9160 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9181 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10295 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10309 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10312 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10318 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10319 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10336 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10340 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10341 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10353 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10364 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10426 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10465 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10594 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10636 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10643 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10644 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10656 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10657 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10658 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10659 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10665 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10691 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10699 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10765 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10807 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10816 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10825 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10834 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10844 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10858 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10874 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10879 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10891 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10892 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10894 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10897 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10904 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10916 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10917 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10919 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10928 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10943 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10954 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10955 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10972 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10988 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11003 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11017 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11018 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11020 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11067 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11085 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11093 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11114 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11115 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11126 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11139 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11173 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11187 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11341 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11350 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11368 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11377 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11398 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11404 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11425 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11431 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11441 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11456 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11488 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11493 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11532 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11561 | 17 | — | 0150-a-line-of-the.js |
| panel | 11580 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11625 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11694 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11702 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11723 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11728 | 14 | — | 0160-examples.js |
| runStarter | 11742 | 6 | nextOpts | 0160-examples.js |
| useExample | 11892 | 5 | — | 0160-examples.js |
| openExamples | 11897 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11931 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11966 | 7 | — | 0170-catalogs.js |
| catName | 12010 | 1 | — | 0170-catalogs.js |
| openCatalog | 12129 | 73 | — | 0170-catalogs.js |
| catalogRow | 12202 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12236 | 11 | — | 0170-catalogs.js |
| useItem | 12247 | 5 | — | 0170-catalogs.js |
| unitText | 12289 | 5 | — | 0170-catalogs.js |
| loadSugData | 12294 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12301 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12329 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12345 | 15 | — | 0170-catalogs.js |
| unitsIn | 12362 | 14 | — | 0170-catalogs.js |
| unitNote | 12376 | 1 | — | 0170-catalogs.js |
| conversionChips | 12392 | 13 | — | 0170-catalogs.js |
| nameChips | 12407 | 40 | — | 0170-catalogs.js |
| unitCategory | 12448 | 4 | — | 0170-catalogs.js |
| showSuggest | 12452 | 11 | — | 0170-catalogs.js |
| applySuggest | 12464 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12485 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12527 | 62 | — | 0170-catalogs.js |
| argContext | 12594 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12612 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12648 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12676 | 1 | — | 0180-plot.js |
| topParts | 12678 | 12 | — | 0180-plot.js |
| topEquals | 12691 | 9 | — | 0180-plot.js |
| lineItems | 12703 | 28 | — | 0180-plot.js |
| equal2dKey | 12735 | 1 | — | 0180-plot.js |
| equal2dFor | 12736 | 9 | — | 0180-plot.js |
| plotItems | 12745 | 7 | — | 0180-plot.js |
| itemDefines | 12755 | 1 | — | 0180-plot.js |
| boxKind | 12769 | 1 | — | 0180-plot.js |
| tRange | 12771 | 1 | — | 0180-plot.js |
| sampleCurve | 12773 | 27 | — | 0180-plot.js |
| marchCells | 12802 | 48 | — | 0180-plot.js |
| gridAxis | 12850 | 1 | — | 0180-plot.js |
| computeImplicit | 12852 | 50 | — | 0180-plot.js |
| implicitWindow | 12903 | 8 | — | 0180-plot.js |
| shownExpr | 12914 | 1 | — | 0180-plot.js |
| setItems | 12915 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12955 | 1 | — | 0190-sliders.js |
| sliderLetters | 12957 | 10 | — | 0190-sliders.js |
| withSliders | 12968 | 7 | — | 0190-sliders.js |
| sliderOf | 12978 | 9 | — | 0190-sliders.js |
| sliderSet | 12987 | 5 | — | 0190-sliders.js |
| sliderValues | 12992 | 5 | — | 0190-sliders.js |
| sliderShown | 12997 | 1 | — | 0190-sliders.js |
| sliderBox | 13000 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13126 | 22 | — | 0190-sliders.js |
| sliderGif | 13150 | 39 | — | 0190-sliders.js |
| frameWithBand | 13190 | 12 | — | 0190-sliders.js |
| closedCurve | 13204 | 6 | — | 0190-sliders.js |
| selfCrossings | 13216 | 35 | — | 0190-sliders.js |
| crossesItself | 13251 | 38 | — | 0190-sliders.js |
| overlapShare | 13292 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13328 | 1 | — | 0190-sliders.js |
| curveValue | 13329 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13345 | 23 | — | 0190-sliders.js |
| computeCurves | 13368 | 12 | — | 0190-sliders.js |
| curvesBox | 13381 | 8 | — | 0190-sliders.js |
| drawCurves | 13389 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13409 | 10 | — | 0190-sliders.js |
| openPlot | 13419 | 204 | — | 0190-sliders.js |
| openPlotWith | 13631 | 30 | — | 0190-sliders.js |
| askEngine | 13667 | 4 | — | 0190-sliders.js |
| numValue | 13675 | 5 | — | 0190-sliders.js |
| exactText | 13681 | 4 | — | 0190-sliders.js |
| withoutC | 13688 | 8 | — | 0190-sliders.js |
| applyPending | 13697 | 45 | — | 0190-sliders.js |
| compute | 13742 | 98 | — | 0190-sliders.js |
| autoView | 13840 | 50 | — | 0190-sliders.js |
| ctlRoom | 13891 | 4 | — | 0190-sliders.js |
| withoutRoom | 13896 | 5 | — | 0190-sliders.js |
| gifRoom | 13902 | 5 | — | 0190-sliders.js |
| niceStep | 13907 | 6 | — | 0190-sliders.js |
| engineNum | 13914 | 3 | — | 0190-sliders.js |
| fmt | 13918 | 7 | — | 0190-sliders.js |
| gridValues | 13927 | 8 | — | 0190-sliders.js |
| viewOk | 13936 | 4 | — | 0190-sliders.js |
| draw | 13940 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14051 | 27 | — | 0190-sliders.js |
| shortValue | 14080 | 10 | — | 0190-sliders.js |
| zoom | 14090 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14121 | 134 | — | 0190-sliders.js |
| showPoint | 14255 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14281 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14329 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14330 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14335 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14351 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14355 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14356 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14371 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14400 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14410 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14431 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14483 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14487 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14488 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14490 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14494 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14505 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14516 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14527 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14552 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14567 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14588 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14595 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14602 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14621 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14639 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14641 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14654 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14681 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14683 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14688 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14701 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14709 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14711 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14730 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14753 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14759 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14767 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14786 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14817 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14829 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14842 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14844 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14849 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14855 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14856 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14858 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14859 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14866 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14884 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14911 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14979 | 62 | — | 0230-area.js |
| syncAreaBox | 15042 | 8 | — | 0230-area.js |
| setAreaOpen | 15052 | 11 | — | 0230-area.js |
| revToggled | 15065 | 11 | — | 0230-area.js |
| revFailed | 15084 | 6 | — | 0230-area.js |
| revLit | 15090 | 1 | — | 0230-area.js |
| revTo3d | 15091 | 25 | — | 0230-area.js |
| revHint | 15118 | 13 | — | 0230-area.js |
| revReady | 15133 | 7 | — | 0230-area.js |
| buildShapes | 15144 | 27 | — | 0230-area.js |
| buildShapes2d | 15171 | 1 | — | 0230-area.js |
| drawShape2d | 15174 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15185 | 23 | — | 0230-area.js |
| areaG | 15208 | 1 | — | 0230-area.js |
| areaTyped | 15212 | 1 | — | 0230-area.js |
| areaPairChanged | 15213 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15285 | 16 | — | 0230-area.js |
| findCrossings | 15305 | 34 | — | 0230-area.js |
| crossingsOver | 15342 | 12 | — | 0230-area.js |
| niceNumber | 15356 | 14 | — | 0230-area.js |
| short | 15370 | 1 | — | 0230-area.js |
| numberPart | 15372 | 4 | — | 0230-area.js |
| splitRoots | 15377 | 8 | — | 0230-area.js |
| computeArea | 15388 | 11 | — | 0230-area.js |
| areaKey | 15400 | 4 | — | 0230-area.js |
| showAreaMode | 15404 | 7 | — | 0230-area.js |
| setAreaMode | 15411 | 11 | — | 0230-area.js |
| revealArea | 15423 | 9 | — | 0230-area.js |
| computeAreaOnly | 15433 | 75 | — | 0230-area.js |
| seriesY | 15510 | 11 | — | 0230-area.js |
| drawArea | 15521 | 88 | — | 0230-area.js |
| fmtK | 15610 | 5 | — | 0230-area.js |
| revState | 15616 | 4 | — | 0230-area.js |
| revUndoable | 15620 | 12 | — | 0230-area.js |
| revRestore | 15632 | 7 | — | 0230-area.js |
| revOpen | 15640 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15659 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15660 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15662 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15667 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15679 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15682 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15696 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15730 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15737 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15745 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15765 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15775 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15779 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15834 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15836 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15974 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16001 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16082 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16226 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16258 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16271 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16287 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16288 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16290 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16302 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16315 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16322 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16326 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16337 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16543 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16560 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16726 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16744 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16747 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16771 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16791 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16798 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16823 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16836 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16902 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17016 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17051 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17064 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17094 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17116 | 1 | — | 0260-volume.js |
| shapeTo3d | 17118 | 7 | — | 0260-volume.js |
| buildVolume3d | 17125 | 143 | — | 0260-volume.js |
| volumeAuto | 17270 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17282 | 6 | — | 0260-volume.js |
| drawSphere | 17290 | 25 | — | 0260-volume.js |
| clearVolume | 17316 | 8 | — | 0260-volume.js |
| setVolumeShade | 17326 | 15 | — | 0260-volume.js |
| solidNow | 17349 | 7 | — | 0260-volume.js |
| showSolidValues | 17356 | 17 | — | 0260-volume.js |
| solidRefresh | 17374 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17379 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17386 | 30 | — | 0260-volume.js |
| volumeSetup | 17417 | 10 | — | 0260-volume.js |
| realRegion | 17437 | 10 | — | 0260-volume.js |
| findRealRegion | 17447 | 58 | — | 0260-volume.js |
| signChanges | 17506 | 9 | — | 0260-volume.js |
| polar | 17515 | 1 | — | 0260-volume.js |
| regionExpr | 17518 | 6 | — | 0260-volume.js |
| regionNumeric | 17526 | 10 | — | 0260-volume.js |
| regionDigits | 17537 | 1 | — | 0260-volume.js |
| regionExact | 17543 | 1 | — | 0260-volume.js |
| regionIntegral | 17546 | 9 | — | 0260-volume.js |
| aboutValue | 17556 | 1 | — | 0260-volume.js |
| computeVolume | 17559 | 32 | — | 0260-volume.js |
| encOffer | 17594 | 9 | — | 0260-volume.js |
| computeSurface | 17605 | 64 | — | 0260-volume.js |
| encD | 17692 | 1 | — | 0260-volume.js |
| encGrid | 17694 | 5 | — | 0260-volume.js |
| encParts | 17700 | 22 | — | 0260-volume.js |
| encEdge | 17724 | 14 | — | 0260-volume.js |
| nearSimples | 17739 | 12 | — | 0260-volume.js |
| nearSimple | 17751 | 1 | — | 0260-volume.js |
| shiftSq | 17753 | 1 | — | 0260-volume.js |
| encValues | 17755 | 1 | — | 0260-volume.js |
| encRound | 17757 | 39 | — | 0260-volume.js |
| encRect | 17798 | 33 | — | 0260-volume.js |
| encSum | 17833 | 28 | — | 0260-volume.js |
| encNumeric | 17863 | 6 | — | 0260-volume.js |
| encText | 17870 | 12 | — | 0260-volume.js |
| encExpr | 17884 | 13 | — | 0260-volume.js |
| encIntegral | 17899 | 20 | — | 0260-volume.js |
| encRegion | 17922 | 34 | — | 0260-volume.js |
| computeEnclosed | 17957 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18047 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18048 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18061 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18073 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18094 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18096 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18195 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18267 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18284 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18284 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18286 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18293 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18308 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18316 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18322 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18356 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18366 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18378 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18462 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18468 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18477 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18550 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18552 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18561 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18586 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18617 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18683 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18703 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18716 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18727 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18728 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18734 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18784 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18785 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18791 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18815 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18824 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18855 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18862 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18865 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18872 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18890 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18894 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18918 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18925 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18930 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18931 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19115 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19128 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19178 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19186 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19202 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19236 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19254 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19255 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19262 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19268 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19280 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19285 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19300 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19319 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19340 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19390 | 10 | — | 0290-3d-plot-1.js |
| labText | 19401 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19404 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19405 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19416 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19431 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19436 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19455 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19470 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19499 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19501 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19503 | 1 | — | 0290-3d-plot-1.js |
| digits | 19505 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19515 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19519 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19526 | 29 | — | 0290-3d-plot-1.js |
| digText | 19556 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19565 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19567 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19569 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19573 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19585 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19665 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19674 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19690 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19697 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19870 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19897 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19926 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19947 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19959 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19972 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19985 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20045 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20048 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20077 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20155 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20186 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20228 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20274 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20281 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20287 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20296 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20301 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20307 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20308 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20309 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20313 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20314 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20315 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20323 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20375 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20399 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20456 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20486 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20517 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20541 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20548 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20603 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20610 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20821 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20840 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20883 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20886 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20887 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20889 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20893 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20899 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21014 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21063 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21083 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21218 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21231 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21288 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21409 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21574 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21617 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21817 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21838 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21840 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21851 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21870 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21901 | 1 | — | 0310-3d-plot-3.js |
| pp | 21903 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21906 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21913 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21923 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21930 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21968 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22008 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22016 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22023 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22053 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22055 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22062 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22079 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22093 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22168 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22283 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22353 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22382 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22435 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22460 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22519 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22531 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22783 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22787 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23570 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23583 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23604 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23635 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23855 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23856 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23858 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23867 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23868 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23870 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23873 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23874 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23880 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23891 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23892 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23905 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23938 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23952 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23972 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23995 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24019 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24040 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24055 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24075 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24101 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24111 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24134 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24147 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24173 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24703 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24709 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24711 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24730 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24788 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24792 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24798 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24806 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24818 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25021 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25024 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25027 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25028 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25029 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25055 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25062 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25074 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25083 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25103 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25126 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25132 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25136 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25155 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25193 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25237 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25271 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25273 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25274 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25280 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25282 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25294 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25307 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25319 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25330 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25349 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25362 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25384 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25391 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25403 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25408 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25453 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25481 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25496 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25533 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25601 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25814 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25839 | 14 | — | 0380-user-definitions.js |
| noteNames | 25854 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25870 | 26 | — | 0380-user-definitions.js |
| renameDef | 25900 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25909 | 1 | — | 0380-user-definitions.js |
| openDefs | 25910 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26057 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26065 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26084 | 9 | — | 0390-exchange-rates.js |
| openRates | 26093 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26127 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26137 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26138 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26147 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26158 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26168 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26212 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26233 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26245 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26258 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26271 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26272 | 28 | — | 0400-history-search-selection.js |
| selKey | 26305 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26306 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26330 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26355 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26363 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26391 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26399 | 12 | — | 0400-history-search-selection.js |
| selMore | 26411 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26484 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26489 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26501 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26502 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26518 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26527 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26552 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26577 | 12 | — | 0410-memory-keys.js |
| showMemory | 26589 | 6 | — | 0410-memory-keys.js |
| memOp | 26601 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26618 | 3 | — | 0410-memory-keys.js |
| memAdd | 26621 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26671 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26688 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26698 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26704 | 5 | — | 0420-what-is-new.js |
| closeNews | 26711 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26712 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26757 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26780 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26781 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26784 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26795 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26797 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26826 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26836 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26841 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26850 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26900 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26902 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26918 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26927 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26936 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26954 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26976 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26994 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27003 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27020 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27023 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27029 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27038 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27048 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27059 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27083 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27104 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27105 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27119 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27125 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27131 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27146 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27250 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27257 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27285 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27291 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27300 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27307 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27316 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27321 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27326 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27327 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27328 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27337 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27342 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27353 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27360 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27384 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27387 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27404 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27435 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27442 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27445 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27448 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27452 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27463 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27482 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27701 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27719 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27721 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27729 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27732 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27741 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27748 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27755 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27783 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27784 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27788 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27800 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27814 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27876 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27909 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27998 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28011 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28044 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28107 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28109 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28145 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28152 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28154 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28155 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28157 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28158 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28160 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28163 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28174 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28176 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28178 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28191 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28200 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28201 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28205 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28266 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28276 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28286 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28389 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28464 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28514 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28587 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28627 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28632 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28638 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28696 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28703 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28705 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28725 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28726 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28727 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28729 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28732 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28733 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28779 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28794 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28798 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28804 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28810 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28856 | 1 | — | 0450-conversion.js |
| fuelFrom | 28857 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28860 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28879 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28881 | 5 | — | 0460-statistics-1.js |
| statNum | 28887 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28902 | 5 | — | 0460-statistics-1.js |
| statVal | 28911 | 4 | — | 0460-statistics-1.js |
| statPlain | 28923 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28934 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28946 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28958 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28971 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28978 | 4 | — | 0460-statistics-1.js |
| statMedian | 28988 | 1 | — | 0460-statistics-1.js |
| statSum | 28992 | 5 | — | 0460-statistics-1.js |
| statOne | 28998 | 17 | — | 0460-statistics-1.js |
| allSame | 29018 | 1 | — | 0460-statistics-1.js |
| statLine | 29021 | 17 | — | 0460-statistics-1.js |
| statR2 | 29040 | 10 | — | 0460-statistics-1.js |
| statModels | 29051 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29170 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29180 | 14 | — | 0460-statistics-1.js |
| slipKey | 29222 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29224 | 155 | — | 0460-statistics-1.js |
| importDecode | 29394 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29411 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29432 | 7 | — | 0460-statistics-1.js |
| importParse | 29440 | 33 | — | 0460-statistics-1.js |
| importFailText | 29473 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29484 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29499 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29574 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29598 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29604 | 2 | — | 0460-statistics-1.js |
| noteWord | 29608 | 1 | — | 0460-statistics-1.js |
| noteUses | 29610 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29624 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30300 | 9 | — | 0460-statistics-1.js |
| DISTS | 30310 | 7 | — | 0460-statistics-1.js |
| distCheck | 30319 | 7 | — | 0460-statistics-1.js |
| distPdf | 30327 | 14 | — | 0460-statistics-1.js |
| distMoments | 30362 | 7 | — | 0470-statistics-2.js |
| distRange | 30369 | 8 | — | 0470-statistics-2.js |
| distExpr | 30383 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30400 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30443 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30471 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30487 | 8 | — | 0470-statistics-2.js |
| tickNum | 30495 | 1 | — | 0470-statistics-2.js |
| binStep | 30499 | 10 | — | 0470-statistics-2.js |
| statPoly | 30510 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30531 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30533 | 1 | — | 0470-statistics-2.js |
| statsNow | 30539 | 1 | — | 0470-statistics-2.js |
| statsWith | 30546 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30558 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30581 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30595 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31333 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31718 | 1 | — | 0480-tools-1.js |
| toolMatches | 31719 | 6 | — | 0480-tools-1.js |
| toolTexts | 31730 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31743 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31752 | 4 | — | 0480-tools-1.js |
| toolMoment | 31761 | 1 | — | 0480-tools-1.js |
| toolCopy | 31762 | 1 | — | 0480-tools-1.js |
| toolKeep | 31763 | 1 | — | 0480-tools-1.js |
| toolMemo | 31765 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31766 | 1 | — | 0480-tools-1.js |
| itApi | 31767 | 8 | — | 0480-tools-1.js |
| loadCAD | 31776 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31782 | 4 | — | 0480-tools-1.js |
| cadApi | 31786 | 12 | — | 0480-tools-1.js |
| openCAD | 31798 | 4 | — | 0480-tools-1.js |
| pickCad | 31804 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31829 | 8 | — | 0480-tools-1.js |
| cadArrived | 31837 | 26 | — | 0480-tools-1.js |
| loadAR | 31864 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31867 | 4 | — | 0480-tools-1.js |
| arApi | 31873 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31880 | 3 | — | 0480-tools-1.js |
| loadTech | 31886 | 4 | — | 0480-tools-1.js |
| jsonOf | 31890 | 1 | — | 0480-tools-1.js |
| techApi | 31891 | 23 | — | 0480-tools-1.js |
| openTech | 31914 | 3 | — | 0480-tools-1.js |
| addToolLine | 31919 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31933 | 1 | — | 0480-tools-1.js |
| itKindOf | 31938 | 15 | — | 0480-tools-1.js |
| itWork | 31953 | 4 | — | 0480-tools-1.js |
| itPreview | 31958 | 8 | — | 0480-tools-1.js |
| itCommit | 31967 | 8 | — | 0480-tools-1.js |
| updateItBand | 31978 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31994 | 3 | — | 0480-tools-1.js |
| useTool | 31997 | 11 | — | 0480-tools-1.js |
| toolRow | 32008 | 5 | — | 0480-tools-1.js |
| openTools | 32013 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32079 | 2 | — | 0480-tools-1.js |
| PV | 32082 | 23 | — | 0480-tools-1.js |
| PHYS | 32107 | 144 | — | 0480-tools-1.js |
| sigDigits | 32252 | 8 | — | 0480-tools-1.js |
| sigRound | 32262 | 13 | — | 0480-tools-1.js |
| unitShow | 32276 | 1 | — | 0480-tools-1.js |
| supNum | 32277 | 1 | — | 0480-tools-1.js |
| unitDim | 32280 | 8 | — | 0480-tools-1.js |
| physValue | 32290 | 14 | — | 0480-tools-1.js |
| physParse | 32305 | 6 | — | 0480-tools-1.js |
| physSolve | 32312 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32353 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32554 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32555 | 1 | — | 0480-tools-1.js |
| prRng | 32558 | 5 | — | 0480-tools-1.js |
| prGcd | 32563 | 1 | — | 0480-tools-1.js |
| prQ | 32564 | 1 | — | 0480-tools-1.js |
| prQtext | 32565 | 1 | — | 0480-tools-1.js |
| prPoly | 32568 | 9 | — | 0480-tools-1.js |
| prMake | 32578 | 75 | — | 0480-tools-1.js |
| prSteps | 32654 | 1 | — | 0480-tools-1.js |
| prAsk | 32655 | 6 | — | 0480-tools-1.js |
| prAnswer | 32662 | 8 | — | 0480-tools-1.js |
| prParts | 32671 | 7 | — | 0480-tools-1.js |
| prJudge | 32679 | 23 | — | 0480-tools-1.js |
| prHint | 32703 | 11 | — | 0480-tools-1.js |
| prRedo | 32714 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32715 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32716 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32720 | 2 | — | 0480-tools-1.js |
| prIsIT | 32722 | 1 | — | 0480-tools-1.js |
| prSub | 32723 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32724 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32725 | 76 | — | 0480-tools-1.js |
| prAskIT | 32801 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32827 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32839 | 18 | — | 0480-tools-1.js |
| prHintIT | 32858 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32886 | 32 | — | 0480-tools-1.js |
| itGoName | 33034 | 6 | — | 0490-tools-2.js |
| itGo | 33040 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33045 | 23 | — | 0490-tools-2.js |
| openITIndex | 33068 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33082 | 13 | — | 0490-tools-2.js |
| prPrint | 33095 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33105 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33215 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33299 | 1 | — | 0490-tools-2.js |
| cardOf | 33308 | 1 | — | 0490-tools-2.js |
| levelName | 33309 | 1 | — | 0490-tools-2.js |
| openLearn | 33310 | 30 | — | 0490-tools-2.js |
| cardGraph | 33341 | 34 | — | 0490-tools-2.js |
| cardExample | 33379 | 18 | — | 0490-tools-2.js |
| cardSection | 33397 | 1 | — | 0490-tools-2.js |
| symLearned | 33414 | 1 | — | 0490-tools-2.js |
| symDictInto | 33415 | 26 | — | 0490-tools-2.js |
| symExample | 33445 | 7 | — | 0490-tools-2.js |
| symSlider | 33453 | 25 | — | 0490-tools-2.js |
| openSymCard | 33479 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33506 | 33 | — | 0490-tools-2.js |
| openCard | 33540 | 34 | — | 0490-tools-2.js |
| autoArgs | 33575 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33585 | 27 | — | 0490-tools-2.js |
| keyWhere | 33616 | 8 | — | 0490-tools-2.js |
| howShown | 33624 | 1 | — | 0490-tools-2.js |
| howGo | 33625 | 1 | — | 0490-tools-2.js |
| howRow | 33626 | 9 | — | 0490-tools-2.js |
| cardForLine | 33636 | 24 | — | 0490-tools-2.js |
| cardKeys | 33661 | 1 | — | 0490-tools-2.js |
| cardHow | 33666 | 7 | — | 0490-tools-2.js |
| lsE | 33674 | 1 | — | 0490-tools-2.js |
| lsS | 33675 | 1 | — | 0490-tools-2.js |
| lessonFill | 33686 | 10 | — | 0490-tools-2.js |
| prHow | 33697 | 1 | — | 0490-tools-2.js |
| unitSheet | 33700 | 10 | — | 0490-tools-2.js |
| newestLine | 33713 | 1 | — | 0490-tools-2.js |
| openToolId | 33714 | 1 | — | 0490-tools-2.js |
| open3dTry | 33715 | 7 | — | 0490-tools-2.js |
| needLine | 33722 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33723 | 36 | — | 0490-tools-2.js |
| openAppCard | 33759 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33778 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33783 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33791 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33803 | 8 | — | 0500-lists.js |
| openLists | 33811 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33821 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33887 | 2 | — | 0510-result-actions.js |
| copyActs | 33889 | 1 | — | 0510-result-actions.js |
| valueSheet | 33890 | 6 | — | 0510-result-actions.js |
| resultSheet | 33904 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33917 | 7 | — | 0510-result-actions.js |
| keepResult | 33931 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34104 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34309 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34346 | 11 | — | 0520-settings.js |
| fitBar | 34363 | 8 | — | 0520-settings.js |
| fitEntry | 34381 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34397 | 10 | — | 0520-settings.js |
| precisionSheet | 34408 | 14 | — | 0520-settings.js |
| cycle | 34422 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34448 | 5 | — | 0530-about.js |
| shareApp | 34454 | 6 | — | 0530-about.js |
| sendFeedback | 34462 | 9 | — | 0530-about.js |
| openAbout | 34471 | 51 | — | 0530-about.js |
| loadLicenses | 34523 | 10 | — | 0530-about.js |
| openLicenses | 34533 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34563 | 1 | — | 0540-pro.js |
| proPrompt | 34569 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34606 | 5 | — | 0540-pro.js |
| openTerms | 34614 | 1 | — | 0540-pro.js |
| cautionLine | 34620 | 4 | — | 0540-pro.js |
| joinSentences | 34625 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34630 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34642 | 1 | — | 0540-pro.js |
| PRO_LINE | 34644 | 24 | — | 0540-pro.js |
| PRO_INFO | 34669 | 32 | — | 0540-pro.js |
| proFeatures | 34705 | 7 | — | 0540-pro.js |
| proIco | 34735 | 6 | — | 0540-pro.js |
| freeFeatures | 34742 | 6 | — | 0540-pro.js |
| openPro | 34748 | 7 | — | 0540-pro.js |
| proStrip | 34759 | 18 | — | 0540-pro.js |
| fillPro | 34777 | 78 | — | 0540-pro.js |
| buyPro | 34855 | 4 | — | 0540-pro.js |
| restorePro | 34859 | 5 | — | 0540-pro.js |
| proChanged | 34865 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34881 | 30 | — | 0550-export.js |
| plainNumber | 34916 | 4 | — | 0550-export.js |
| clearHistImport | 34928 | 4 | histImport | 0550-export.js |
| importHistory | 34932 | 6 | histImport | 0550-export.js |
| csvContext | 34953 | 6 | — | 0550-export.js |
| readContext | 34959 | 13 | — | 0550-export.js |
| mapSnapshot | 34972 | 1 | — | 0550-export.js |
| fitFormOk | 34977 | 1 | — | 0550-export.js |
| histArith | 34983 | 28 | — | 0550-export.js |
| histValueOk | 35011 | 1 | — | 0550-export.js |
| histDec | 35019 | 1 | — | 0550-export.js |
| histKindCell | 35027 | 1 | — | 0550-export.js |
| histValueCell | 35034 | 1 | — | 0550-export.js |
| histSolFits | 35037 | 9 | — | 0550-export.js |
| histValueFits | 35049 | 21 | — | 0550-export.js |
| histToolFromFile | 35074 | 15 | — | 0550-export.js |
| histKeyExpr | 35090 | 1 | — | 0550-export.js |
| histFromComma | 35092 | 7 | — | 0550-export.js |
| histFromFile | 35103 | 6 | — | 0550-export.js |
| histExprFromFile | 35112 | 4 | — | 0550-export.js |
| histMinute | 35118 | 1 | — | 0550-export.js |
| histFileSame | 35131 | 23 | — | 0550-export.js |
| histAnswerKey | 35157 | 6 | — | 0550-export.js |
| histSameLine | 35166 | 2 | — | 0550-export.js |
| renumberRead | 35172 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35187 | 6 | — | 0550-export.js |
| parseHistoryFile | 35194 | 91 | — | 0550-export.js |
| histCsvKey | 35310 | 1 | — | 0550-export.js |
| readHistoryFile | 35319 | 85 | histPinned | 0550-export.js |
| historyFileText | 35408 | 1 | — | 0550-export.js |
| exportHistory | 35411 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35442 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35447 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35455 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35465 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35471 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35480 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35498 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35528 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35551 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35558 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35593 | 7 | — | 0570-back-pause.js |
| resetKeys | 35604 | 5 | — | 0570-back-pause.js |
| resetSheet | 35609 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35634 | 12 | — | 0570-back-pause.js |
| undoReady | 35648 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35652 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35654 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35657 | 7 | — | 0570-back-pause.js |
| resetAll | 35664 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35694 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35703 | 23 | — | 0570-back-pause.js |
| defsOf | 35726 | 1 | — | 0570-back-pause.js |
| namesGone | 35728 | 10 | — | 0570-back-pause.js |
| putBackLater | 35741 | 7 | — | 0570-back-pause.js |
| lostSheet | 35750 | 10 | — | 0570-back-pause.js |
| resetUndo | 35760 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35821 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35830 | 4 | — | 0570-back-pause.js |
| plainObj | 35834 | 1 | — | 0570-back-pause.js |
| keptInner | 35836 | 1 | — | 0570-back-pause.js |
| nameOk | 35838 | 1 | — | 0570-back-pause.js |
| textOk | 35839 | 1 | — | 0570-back-pause.js |
| defVarOk | 35840 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35841 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35844 | 2 | — | 0570-back-pause.js |
| backupValue | 35847 | 57 | — | 0570-back-pause.js |
| backupCheck | 35907 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35956 | 4 | — | 0570-back-pause.js |
| utf8Size | 35981 | 10 | — | 0570-back-pause.js |
| megabytes | 35991 | 1 | — | 0570-back-pause.js |
| groupedInt | 35992 | 1 | — | 0570-back-pause.js |
| backupOver | 35994 | 35 | — | 0570-back-pause.js |
| backupData | 36030 | 24 | — | 0570-back-pause.js |
| backupExport | 36054 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36091 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36105 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36123 | 13 | — | 0570-back-pause.js |
| backupArrived | 36137 | 7 | — | 0570-back-pause.js |
| backupSheet | 36145 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36175 | 1 | — | 0570-back-pause.js |
| defineEach | 36177 | 12 | — | 0570-back-pause.js |
| backupApply | 36189 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36240 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36241 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36274 | 3 | — | 0580-boot.js |
| activeSkin | 36277 | 1 | — | 0580-boot.js |
| skinFace | 36279 | 6 | — | 0580-boot.js |
| openSettingAt | 36286 | 8 | — | 0580-boot.js |
| openThemes | 36295 | 5 | — | 0580-boot.js |
| closeSkinTip | 36305 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36306 | 21 | skinTip | 0580-boot.js |
| tellBars | 36330 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36340 | 7 | — | 0580-boot.js |
| addKeyHint | 36348 | 4 | — | 0580-boot.js |
| syncKeyHints | 36352 | 6 | — | 0580-boot.js |
| fitKeyHints | 36360 | 13 | — | 0580-boot.js |
| applyTheme | 36374 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36405 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36429 | 20 | — | 0580-boot.js |
| chooseLanguage | 36452 | 5 | — | 0580-boot.js |
| langAutoLabel | 36458 | 5 | — | 0580-boot.js |
| langAutoNote | 36463 | 1 | — | 0580-boot.js |
| setLanguage | 36464 | 25 | — | 0580-boot.js |
| boot | 36513 | 28 | — | 0580-boot.js |
| startupMark | 36546 | 8 | — | 0580-boot.js |
| startEngine | 36554 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
