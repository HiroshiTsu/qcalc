# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,283、ページの関数の一番上の関数 1,803、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24773 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32933 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31951 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26193 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5758 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33850 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24517 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27647 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29754 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14842 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36707 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18225 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26862 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23602 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9730 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20908 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34999 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22595 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21680 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18448 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12245 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23394 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31544 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28076 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19012 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34695 | 146 | tools | 0480-tools-1.js |
| revShells | 17704 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17968 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5057 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15546 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12415 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1887 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2882 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1709 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11472 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1894 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2387 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28257 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8845 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2849 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28370 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31823 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1891 | 57 | 2 | keepLine, releaseKept |
| histSel | 1869 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1896 | 8 | 2 | liveCell, liveCellOff |
| page | 2178 | 8 | 2 | setPage, settingsChanged |
| sugData | 13584 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1871 | 5 | 2 | memAdd, memOp |
| backupTip | 38904 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1869 | 4 | 2 | closeNews, showNews |
| fromBand | 1897 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5680 | 4 | 2 | commit, commitWork |
| stopping | 5680 | 4 | 2 | commit, commitWork |
| ansLater | 570 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38969 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 348 | 2 | 2 | hideToast, toast |
| histQuery | 1869 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1896 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1967 | 2 | 2 | autoFold, foldKeys |
| refitT | 865 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 949 | 1 | 2 | openSettings, saveSettings |
| livePending | 1895 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3602 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5680 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12904 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13584 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37598 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38212 | 1 | 2 | fileSaved, saveText |
| S | 914 | 81 | 1 | openSettings |
| NF | 981 | 46 | 1 | applyNumFmt |
| commaMode | 981 | 30 | 1 | applyNumFmt |
| engineReady | 3602 | 11 | 1 | startEngine |
| ansNos | 1727 | 10 | 1 | setAnsNos |
| PRO | 1267 | 6 | 1 | proChanged |
| dualKeys | 2387 | 6 | 1 | applyDualKeys |
| keysFolded | 2431 | 6 | 1 | foldKeys |
| rpnKeys | 2342 | 5 | 1 | buildKeypad |
| histTouching | 1910 | 4 | 1 | histTouchEnd |
| digitsSeen | 29170 | 4 | 1 | digitsMark |
| histReveal | 1900 | 3 | 1 | revealHistLine |
| pinch | 2027 | 3 | 1 | bindPinch |
| engineName | 37112 | 3 | 1 | startEngine |
| ansFromPage | 580 | 2 | 1 | setAnsFromPage |
| liveRes | 1895 | 2 | 1 | showPreview |
| progEl | 2559 | 2 | 1 | progBand |
| rpnEl | 2759 | 2 | 1 | rpnPaint |
| previewTimer | 3602 | 2 | 1 | exprChanged |
| busyTimer | 5680 | 2 | 1 | commitWork |
| flashTimer | 6051 | 2 | 1 | flashRecorded |
| iRad | 15957 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 341 | 1 | — | 0020-helpers.js |
| vibrate | 346 | 1 | — | 0020-helpers.js |
| toast | 351 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 380 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 385 | 7 | toastTimer | 0020-helpers.js |
| copyText | 394 | 4 | — | 0020-helpers.js |
| openUrl | 398 | 4 | — | 0020-helpers.js |
| manualLang | 412 | 1 | — | 0020-helpers.js |
| manualUrl | 413 | 1 | — | 0020-helpers.js |
| manualPdf | 414 | 1 | — | 0020-helpers.js |
| loadManual | 415 | 11 | — | 0020-helpers.js |
| openManualWeb | 427 | 4 | — | 0020-helpers.js |
| openManual | 432 | 13 | — | 0020-helpers.js |
| renderManual | 445 | 33 | — | 0020-helpers.js |
| manualGo | 478 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 536 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 586 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 843 | 1 | — | 0040-settings.js |
| clampText | 844 | 1 | — | 0040-settings.js |
| textFactor | 845 | 1 | — | 0040-settings.js |
| textScale | 846 | 1 | — | 0040-settings.js |
| histScale | 847 | 1 | — | 0040-settings.js |
| wrapMode | 855 | 1 | — | 0040-settings.js |
| wrapChars | 856 | 1 | — | 0040-settings.js |
| applyWrap | 857 | 5 | — | 0040-settings.js |
| applyTextSize | 866 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 882 | 5 | refitT | 0040-settings.js |
| setTextFactor | 889 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 963 | 4 | — | 0050-number-format.js |
| localeFormat | 970 | 11 | — | 0050-number-format.js |
| groupLike | 988 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1003 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1042 | 14 | — | 0050-number-format.js |
| isDigit | 1056 | 1 | — | 0050-number-format.js |
| ungroupDots | 1062 | 5 | — | 0050-number-format.js |
| unApart | 1070 | 1 | — | 0050-number-format.js |
| toInternal | 1071 | 12 | — | 0050-number-format.js |
| basedPoint | 1084 | 1 | — | 0050-number-format.js |
| toDisplay | 1089 | 1 | — | 0050-number-format.js |
| answerDisplay | 1091 | 1 | — | 0050-number-format.js |
| withSigns | 1092 | 7 | — | 0050-number-format.js |
| displayed | 1099 | 8 | — | 0050-number-format.js |
| mathSource | 1124 | 13 | — | 0050-number-format.js |
| commaMath | 1138 | 17 | — | 0050-number-format.js |
| decSign | 1156 | 1 | — | 0050-number-format.js |
| digitSpaces | 1168 | 27 | — | 0050-number-format.js |
| groupedRun | 1198 | 11 | — | 0050-number-format.js |
| barsProblem | 1212 | 5 | — | 0050-number-format.js |
| formatProblem | 1218 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1268 | 8 | — | 0060-pro.js |
| proOffered | 1276 | 1 | — | 0060-pro.js |
| hasPro | 1277 | 1 | — | 0060-pro.js |
| proGate | 1348 | 6 | — | 0060-pro.js |
| maxPrecision | 1354 | 1 | — | 0060-pro.js |
| try3dLeft | 1364 | 4 | — | 0060-pro.js |
| can3d | 1368 | 1 | — | 0060-pro.js |
| may3d | 1370 | 1 | — | 0060-pro.js |
| open3dOk | 1372 | 6 | — | 0060-pro.js |
| startTry3d | 1378 | 6 | — | 0060-pro.js |
| endTry3d | 1385 | 7 | — | 0060-pro.js |
| showTry3d | 1392 | 1 | — | 0060-pro.js |
| trycadLeft | 1397 | 1 | — | 0060-pro.js |
| trycadMark | 1401 | 1 | — | 0060-pro.js |
| trycadWasOn | 1402 | 1 | — | 0060-pro.js |
| cadOk | 1403 | 12 | — | 0060-pro.js |
| endTrycad | 1415 | 6 | — | 0060-pro.js |
| left3d | 1423 | 6 | — | 0060-pro.js |
| reviewApi | 1453 | 4 | — | 0060-pro.js |
| reviewRec | 1457 | 1 | — | 0060-pro.js |
| installTime | 1465 | 6 | — | 0060-pro.js |
| reviewWhy | 1472 | 22 | — | 0060-pro.js |
| reviewMoment | 1495 | 6 | — | 0060-pro.js |
| askReview | 1501 | 6 | — | 0060-pro.js |
| reviewNote | 1507 | 1 | — | 0060-pro.js |
| noteUse | 1513 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1518 | 9 | — | 0060-pro.js |
| reviewDone | 1528 | 7 | — | 0060-pro.js |
| decimalsOnly | 1542 | 1 | — | 0060-pro.js |
| withFraction | 1544 | 1 | — | 0060-pro.js |
| optsFor | 1545 | 4 | — | 0060-pro.js |
| addNotes | 1552 | 4 | — | 0060-pro.js |
| exactBeside | 1559 | 4 | — | 0060-pro.js |
| plainerForms | 1563 | 19 | — | 0060-pro.js |
| engineOpts | 1582 | 7 | — | 0060-pro.js |
| timeLimit | 1614 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1632 | 14 | — | 0070-history.js |
| histLineCheck | 1674 | 16 | — | 0070-history.js |
| validAnsNo | 1690 | 1 | — | 0070-history.js |
| histNoOf | 1708 | 1 | — | 0070-history.js |
| numberLines | 1711 | 6 | histNo | 0070-history.js |
| ansSkip | 1726 | 1 | — | 0070-history.js |
| setAnsNos | 1735 | 4 | ansNos | 0070-history.js |
| ansOf | 1741 | 13 | — | 0070-history.js |
| ansFollowHistory | 1756 | 9 | — | 0070-history.js |
| ansOfNow | 1766 | 7 | — | 0070-history.js |
| keepAsAns | 1775 | 15 | — | 0070-history.js |
| ansAgain | 1790 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1813 | 6 | — | 0070-history.js |
| ansNowAt | 1820 | 6 | — | 0070-history.js |
| toAsk | 1841 | 1 | — | 0070-history.js |
| askUses | 1842 | 16 | — | 0070-history.js |
| saveHistoryNow | 1859 | 1 | — | 0070-history.js |
| trimHistory | 1862 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1921 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1927 | 1 | — | 0080-elements-1.js |
| histUser | 1928 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1929 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1955 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1970 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1981 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2003 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2009 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2028 | 1 | — | 0080-elements-1.js |
| pinchApply | 2031 | 9 | — | 0080-elements-1.js |
| freezeLong | 2044 | 9 | — | 0080-elements-1.js |
| thawLong | 2053 | 1 | — | 0080-elements-1.js |
| bindPinch | 2054 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2164 | 1 | — | 0080-elements-1.js |
| makeKey | 2203 | 46 | — | 0080-elements-1.js |
| bindPress | 2252 | 25 | — | 0080-elements-1.js |
| openVarPop | 2280 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2292 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2298 | 1 | — | 0080-elements-1.js |
| symPage | 2302 | 23 | — | 0080-elements-1.js |
| symFields | 2326 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2343 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2389 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2412 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2413 | 12 | — | 0080-elements-1.js |
| foldKeys | 2432 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2448 | 35 | — | 0080-elements-1.js |
| setPage | 2483 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2496 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2509 | 9 | — | 0080-elements-1.js |
| progOn | 2529 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2530 | 4 | — | 0080-elements-1.js |
| progType | 2535 | 7 | — | 0080-elements-1.js |
| progInt | 2543 | 5 | — | 0080-elements-1.js |
| progParts | 2548 | 11 | — | 0080-elements-1.js |
| progBand | 2560 | 10 | progEl | 0080-elements-1.js |
| progSave | 2570 | 1 | — | 0080-elements-1.js |
| rpnClean | 2586 | 10 | — | 0080-elements-1.js |
| rpnItem | 2597 | 8 | — | 0080-elements-1.js |
| rpnLine | 2606 | 1 | — | 0080-elements-1.js |
| rpnFill | 2608 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2615 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2622 | 1 | — | 0080-elements-1.js |
| rpnSave | 2624 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2625 | 1 | — | 0080-elements-1.js |
| rpnKey | 2629 | 7 | — | 0080-elements-1.js |
| rpnArg | 2639 | 14 | — | 0080-elements-1.js |
| rpnWork | 2656 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2666 | 1 | — | 0080-elements-1.js |
| rpnTake | 2667 | 16 | — | 0080-elements-1.js |
| rpnOp | 2683 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2708 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2719 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2730 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2736 | 7 | — | 0080-elements-1.js |
| rpnShown | 2747 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2760 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2789 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2792 | 6 | — | 0080-elements-1.js |
| progRefresh | 2799 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2804 | 37 | — | 0080-elements-1.js |
| offerUndo | 2850 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2855 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2873 | 6 | — | 0080-elements-1.js |
| nfOpts | 2883 | 1 | — | 0080-elements-1.js |
| tgt | 2887 | 1 | — | 0080-elements-1.js |
| boxed | 2887 | 1 | — | 0080-elements-1.js |
| targetChanged | 2890 | 1 | — | 0080-elements-1.js |
| boxSelected | 2892 | 1 | — | 0080-elements-1.js |
| stepOver | 2894 | 1 | — | 0080-elements-1.js |
| insert | 2895 | 34 | — | 0080-elements-1.js |
| naturalKey | 2934 | 17 | — | 0080-elements-1.js |
| naturalMove | 2953 | 11 | — | 0080-elements-1.js |
| mlOn | 2972 | 1 | — | 0080-elements-1.js |
| mlSetup | 2983 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3014 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3016 | 1 | — | 0080-elements-1.js |
| mlFromField | 3020 | 22 | — | 0080-elements-1.js |
| mlPlain | 3042 | 5 | — | 0080-elements-1.js |
| mlChanged | 3049 | 9 | — | 0080-elements-1.js |
| mlText | 3058 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3059 | 2 | — | 0080-elements-1.js |
| mlWords | 3062 | 5 | — | 0080-elements-1.js |
| mlInsert | 3068 | 14 | — | 0080-elements-1.js |
| mlAction | 3083 | 8 | — | 0080-elements-1.js |
| action | 3091 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3181 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3300 | 14 | — | 0080-elements-1.js |
| autosize | 3314 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3336 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3343 | 15 | — | 0080-elements-1.js |
| revealX | 3358 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3381 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3416 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3417 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3453 | 1 | — | 0086-key-modes.js |
| kmParen | 3455 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3461 | 5 | — | 0086-key-modes.js |
| kmBuild | 3466 | 12 | — | 0086-key-modes.js |
| firstModes | 3479 | 5 | — | 0086-key-modes.js |
| kmTitle | 3484 | 1 | — | 0086-key-modes.js |
| kmChoose | 3485 | 5 | — | 0086-key-modes.js |
| kmSet | 3490 | 4 | — | 0086-key-modes.js |
| kmSync | 3495 | 23 | — | 0086-key-modes.js |
| kmLeave | 3519 | 1 | — | 0086-key-modes.js |
| focusExpr | 3520 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3534 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3553 | 9 | — | 0090-elements-2.js |
| givenExpr | 3569 | 23 | — | 0090-elements-2.js |
| normalizeField | 3592 | 7 | — | 0090-elements-2.js |
| noteField | 3609 | 9 | — | 0090-elements-2.js |
| stepField | 3618 | 13 | — | 0090-elements-2.js |
| syncTyping | 3633 | 1 | — | 0090-elements-2.js |
| exprChanged | 3634 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3655 | 1 | — | 0090-elements-2.js |
| asRead | 3656 | 1 | — | 0090-elements-2.js |
| treeProblem | 3658 | 23 | — | 0090-elements-2.js |
| isOpen | 3682 | 1 | — | 0090-elements-2.js |
| updateMathView | 3686 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3719 | 9 | — | 0090-elements-2.js |
| mathMarks | 3731 | 9 | — | 0090-elements-2.js |
| naturalSource | 3746 | 8 | — | 0090-elements-2.js |
| revealAt | 3754 | 10 | — | 0090-elements-2.js |
| revealIn | 3765 | 5 | — | 0090-elements-2.js |
| inputNotes | 3816 | 72 | — | 0090-elements-2.js |
| withNotes | 3890 | 10 | — | 0090-elements-2.js |
| previewFor | 3902 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3927 | 9 | — | 0090-elements-2.js |
| previewRefs | 3939 | 9 | — | 0090-elements-2.js |
| stopPreview | 3950 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3951 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3990 | 17 | — | 0090-elements-2.js |
| resultOf | 4009 | 1 | — | 0090-elements-2.js |
| shownText | 4010 | 6 | — | 0090-elements-2.js |
| displayResult | 4016 | 7 | — | 0090-elements-2.js |
| typedAgain | 4027 | 5 | — | 0090-elements-2.js |
| copyResultText | 4032 | 5 | — | 0090-elements-2.js |
| latexOf | 4040 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4074 | 20 | — | 0090-elements-2.js |
| ungroupText | 4096 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4102 | 4 | — | 0090-elements-2.js |
| resultText | 4106 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4117 | 40 | — | 0090-elements-2.js |
| supText | 4170 | 1 | — | 0090-elements-2.js |
| topApprox | 4172 | 13 | — | 0090-elements-2.js |
| answerWords | 4188 | 6 | — | 0090-elements-2.js |
| resultLines | 4195 | 7 | — | 0090-elements-2.js |
| hasUnits | 4203 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4211 | 7 | — | 0090-elements-2.js |
| numberNodes | 4221 | 41 | — | 0090-elements-2.js |
| plainInto | 4263 | 14 | — | 0090-elements-2.js |
| groupText | 4283 | 14 | — | 0090-elements-2.js |
| mathWords | 4301 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4365 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4396 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4433 | 7 | — | 0090-elements-2.js |
| showResult | 4440 | 20 | — | 0090-elements-2.js |
| showReply | 4460 | 1 | — | 0090-elements-2.js |
| fitLines | 4463 | 34 | — | 0090-elements-2.js |
| isMathWord | 4500 | 1 | — | 0090-elements-2.js |
| mathResult | 4503 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4714 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4715 | 6 | — | 0090-elements-2.js |
| argName | 4801 | 8 | — | 0090-elements-2.js |
| argNames | 4809 | 1 | — | 0090-elements-2.js |
| kindText | 4810 | 7 | — | 0090-elements-2.js |
| localMessage | 4819 | 16 | — | 0090-elements-2.js |
| sayable | 4843 | 1 | — | 0090-elements-2.js |
| POLE | 4844 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4845 | 1 | — | 0090-elements-2.js |
| typedCall | 4847 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4851 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4862 | 1 | — | 0100-giac-1.js |
| casKind | 4866 | 4 | — | 0100-giac-1.js |
| lateReply | 4870 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4872 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4885 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4886 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4896 | 7 | — | 0100-giac-1.js |
| casHint | 4904 | 13 | — | 0100-giac-1.js |
| casLoad | 4920 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4924 | 9 | — | 0100-giac-1.js |
| casFailText | 4935 | 1 | — | 0100-giac-1.js |
| casPlain | 4942 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4943 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4948 | 6 | — | 0100-giac-1.js |
| casChecks | 4957 | 1 | — | 0100-giac-1.js |
| casSame | 4958 | 1 | — | 0100-giac-1.js |
| casClose | 4958 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4959 | 1 | — | 0100-giac-1.js |
| casCheck | 4959 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4966 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4996 | 21 | — | 0100-giac-1.js |
| casAngled | 5022 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5028 | 16 | — | 0100-giac-1.js |
| casSigned | 5047 | 9 | — | 0100-giac-1.js |
| casTry | 5057 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5205 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5228 | 64 | — | 0100-giac-1.js |
| whyNone | 5293 | 6 | — | 0100-giac-1.js |
| topArgs | 5300 | 10 | — | 0100-giac-1.js |
| orderNote | 5312 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5315 | 1 | — | 0100-giac-1.js |
| engineForm | 5316 | 1 | — | 0100-giac-1.js |
| exactAgain | 5327 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5338 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5376 | 15 | — | 0100-giac-1.js |
| quantityName | 5391 | 1 | — | 0100-giac-1.js |
| dimText | 5393 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5405 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5415 | 11 | — | 0100-giac-1.js |
| targetOf | 5427 | 19 | — | 0100-giac-1.js |
| dimSum | 5447 | 1 | — | 0100-giac-1.js |
| powersOf | 5448 | 1 | — | 0100-giac-1.js |
| sourceOf | 5450 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5469 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5470 | 1 | — | 0100-giac-1.js |
| otherKind | 5471 | 1 | — | 0100-giac-1.js |
| nearKind | 5474 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5530 | 25 | — | 0100-giac-1.js |
| showPreview | 5563 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5575 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5576 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5577 | 39 | — | 0100-giac-1.js |
| inchHint | 5619 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5633 | 1 | — | 0100-giac-1.js |
| symbolNote | 5636 | 21 | — | 0100-giac-1.js |
| inNote | 5658 | 4 | — | 0100-giac-1.js |
| inchNote | 5662 | 10 | — | 0100-giac-1.js |
| cutMessage | 5673 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5695 | 1 | — | 0100-giac-1.js |
| fieldStep | 5696 | 1 | — | 0100-giac-1.js |
| later | 5697 | 1 | — | 0100-giac-1.js |
| waits | 5698 | 1 | — | 0100-giac-1.js |
| commit | 5719 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5738 | 5 | — | 0100-giac-1.js |
| unanswered | 5745 | 7 | — | 0100-giac-1.js |
| exactCame | 5755 | 3 | — | 0100-giac-1.js |
| commitWork | 5758 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6043 | 1 | — | 0100-giac-1.js |
| keptStale | 6044 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6048 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6052 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6062 | 12 | — | 0100-giac-1.js |
| keepLine | 6074 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6115 | 20 | — | 0100-giac-1.js |
| releaseKept | 6137 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6169 | 1 | — | 0100-giac-1.js |
| keptCut | 6176 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6227 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6252 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6285 | 16 | — | 0100-giac-1.js |
| definitionKept | 6303 | 23 | — | 0100-giac-1.js |
| definitionMade | 6326 | 11 | — | 0100-giac-1.js |
| setInput | 6337 | 12 | — | 0100-giac-1.js |
| hasAns | 6355 | 1 | — | 0110-giac-2.js |
| ansResolved | 6356 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6377 | 7 | — | 0110-giac-2.js |
| announce | 6409 | 7 | — | 0110-giac-2.js |
| formBoxes | 6442 | 1 | — | 0110-giac-2.js |
| cfRow | 6444 | 1 | — | 0110-giac-2.js |
| cfCol | 6445 | 1 | — | 0110-giac-2.js |
| cfOp | 6446 | 1 | — | 0110-giac-2.js |
| cfBig | 6447 | 1 | — | 0110-giac-2.js |
| cfT | 6448 | 1 | — | 0110-giac-2.js |
| cfLbl | 6449 | 1 | — | 0110-giac-2.js |
| textWidth | 6549 | 1 | — | 0110-giac-2.js |
| cfTeX | 6551 | 1 | — | 0110-giac-2.js |
| renderTeX | 6552 | 4 | — | 0110-giac-2.js |
| scanBox | 6560 | 11 | — | 0110-giac-2.js |
| boxText | 6572 | 5 | — | 0110-giac-2.js |
| asUnknown | 6580 | 5 | — | 0110-giac-2.js |
| formUnknown | 6588 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6590 | 9 | — | 0110-giac-2.js |
| formVar | 6600 | 5 | — | 0110-giac-2.js |
| formValue | 6605 | 10 | — | 0110-giac-2.js |
| eqNames | 6616 | 4 | — | 0110-giac-2.js |
| countEq | 6620 | 1 | — | 0110-giac-2.js |
| formProblems | 6622 | 36 | — | 0110-giac-2.js |
| formMissing | 6659 | 9 | — | 0110-giac-2.js |
| openForm | 6669 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6792 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6854 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6878 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6928 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6932 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6967 | 7 | — | 0110-giac-2.js |
| showCellPos | 6974 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6979 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7008 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7018 | 1 | — | 0110-giac-2.js |
| buildEquations | 7019 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7053 | 2 | — | 0110-giac-2.js |
| removeEquation | 7055 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7066 | 6 | — | 0110-giac-2.js |
| eqSide | 7073 | 5 | — | 0110-giac-2.js |
| solveExpr | 7078 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7092 | 4 | — | 0110-giac-2.js |
| closeForm | 7096 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7108 | 4 | — | 0110-giac-2.js |
| focusBox | 7115 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7124 | 11 | — | 0110-giac-2.js |
| formEnter | 7138 | 17 | — | 0110-giac-2.js |
| formChanged | 7155 | 68 | — | 0110-giac-2.js |
| revealResult | 7227 | 14 | — | 0110-giac-2.js |
| formInsert | 7242 | 17 | — | 0110-giac-2.js |
| formCalculate | 7259 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7292 | 8 | — | 0110-giac-2.js |
| formRestore | 7300 | 8 | — | 0110-giac-2.js |
| formRemember | 7309 | 19 | — | 0110-giac-2.js |
| keepDraft | 7331 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7336 | 5 | — | 0110-giac-2.js |
| formStep | 7342 | 14 | — | 0110-giac-2.js |
| formClear | 7356 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7367 | 23 | — | 0110-giac-2.js |
| matrixCells | 7391 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7401 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7414 | 8 | — | 0110-giac-2.js |
| tableIn | 7431 | 18 | — | 0110-giac-2.js |
| splitRow | 7449 | 1 | — | 0110-giac-2.js |
| pasteValue | 7465 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7473 | 10 | — | 0110-giac-2.js |
| pastedValues | 7484 | 7 | — | 0110-giac-2.js |
| pastedCells | 7492 | 8 | — | 0110-giac-2.js |
| pasteText | 7502 | 6 | — | 0110-giac-2.js |
| clipApi | 7511 | 1 | — | 0110-giac-2.js |
| clipShow | 7514 | 4 | — | 0110-giac-2.js |
| clipLook | 7518 | 8 | — | 0110-giac-2.js |
| clipPaste | 7526 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7539 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7608 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7617 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7646 | 27 | — | 0110-giac-2.js |
| parseBlock | 7674 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7688 | 21 | — | 0110-giac-2.js |
| formPaste | 7709 | 28 | — | 0110-giac-2.js |
| splitTop | 7739 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7750 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7793 | 9 | — | 0110-giac-2.js |
| hasX | 7808 | 1 | — | 0110-giac-2.js |
| r6 | 7809 | 1 | — | 0110-giac-2.js |
| eqVars | 7810 | 4 | — | 0110-giac-2.js |
| formGraphable | 7814 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7834 | 12 | — | 0110-giac-2.js |
| around | 7846 | 1 | — | 0110-giac-2.js |
| pairText | 7848 | 1 | — | 0110-giac-2.js |
| formGraph | 7849 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7933 | 11 | — | 0120-giac-3.js |
| plotSystem | 7945 | 15 | — | 0120-giac-3.js |
| matrixRows | 7971 | 15 | — | 0120-giac-3.js |
| graphRoute | 7986 | 39 | — | 0120-giac-3.js |
| graphOf | 8025 | 23 | — | 0120-giac-3.js |
| graphLabel | 8049 | 2 | — | 0120-giac-3.js |
| plottable | 8056 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8065 | 1 | — | 0120-giac-3.js |
| beforeClose | 8067 | 4 | — | 0120-giac-3.js |
| selectBox | 8073 | 17 | — | 0120-giac-3.js |
| firstPart | 8092 | 1 | — | 0120-giac-3.js |
| referenceParts | 8106 | 1 | — | 0120-giac-3.js |
| referenceText | 8107 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8108 | 1 | — | 0120-giac-3.js |
| lineRefs | 8110 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8111 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8138 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8160 | 1 | — | 0120-giac-3.js |
| asValue | 8163 | 1 | — | 0120-giac-3.js |
| refsPut | 8165 | 23 | — | 0120-giac-3.js |
| putAns | 8194 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8205 | 1 | — | 0120-giac-3.js |
| isOwnName | 8216 | 1 | — | 0120-giac-3.js |
| ansApart | 8217 | 1 | — | 0120-giac-3.js |
| ansFixed | 8218 | 12 | — | 0120-giac-3.js |
| ansNot | 8230 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8244 | 1 | — | 0120-giac-3.js |
| hasConstant | 8277 | 4 | — | 0120-giac-3.js |
| rowValue | 8282 | 9 | — | 0120-giac-3.js |
| insertText | 8295 | 1 | — | 0120-giac-3.js |
| wrapValue | 8296 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8299 | 7 | — | 0120-giac-3.js |
| roundHowText | 8307 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8313 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8319 | 1 | — | 0120-giac-3.js |
| sureZeros | 8324 | 5 | — | 0120-giac-3.js |
| farFrom | 8330 | 8 | — | 0120-giac-3.js |
| halfUlp | 8339 | 1 | — | 0120-giac-3.js |
| keptValue | 8347 | 10 | — | 0120-giac-3.js |
| applyUnc | 8359 | 1 | — | 0120-giac-3.js |
| settlePM | 8364 | 1 | — | 0120-giac-3.js |
| settleUnc | 8369 | 23 | — | 0120-giac-3.js |
| pmRight | 8409 | 1 | — | 0120-giac-3.js |
| lossKind | 8410 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8425 | 1 | — | 0120-giac-3.js |
| lossFound | 8429 | 18 | — | 0120-giac-3.js |
| settleLoss | 8449 | 35 | — | 0120-giac-3.js |
| lossPreview | 8486 | 6 | — | 0120-giac-3.js |
| decParts | 8494 | 1 | — | 0120-giac-3.js |
| sigDigits | 8496 | 1 | — | 0120-giac-3.js |
| roundSig | 8498 | 1 | — | 0120-giac-3.js |
| decAgree | 8500 | 1 | — | 0120-giac-3.js |
| curPrecision | 8502 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8506 | 1 | — | 0120-giac-3.js |
| ansBack | 8522 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8540 | 1 | — | 0120-giac-3.js |
| bigGet | 8546 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8549 | 1 | — | 0120-giac-3.js |
| bigTried | 8550 | 1 | — | 0120-giac-3.js |
| hpGet | 8551 | 1 | — | 0120-giac-3.js |
| selUnc | 8555 | 5 | — | 0120-giac-3.js |
| lineUsable | 8561 | 1 | — | 0120-giac-3.js |
| refApprox | 8563 | 7 | — | 0120-giac-3.js |
| refineRefs | 8574 | 36 | — | 0120-giac-3.js |
| askExact | 8620 | 8 | — | 0120-giac-3.js |
| askValue | 8628 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8644 | 23 | — | 0120-giac-3.js |
| knowSure | 8669 | 26 | — | 0120-giac-3.js |
| sureRefs | 8696 | 6 | — | 0120-giac-3.js |
| lineAgain | 8707 | 1 | — | 0120-giac-3.js |
| ungrouped | 8708 | 1 | — | 0120-giac-3.js |
| bigExact | 8709 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8750 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8762 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8768 | 4 | — | 0120-giac-3.js |
| insertResult | 8773 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8812 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8821 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8823 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8829 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8830 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8838 | 1 | — | 0120-giac-3.js |
| renderHistory | 8846 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8885 | 4 | — | 0120-giac-3.js |
| drawOlder | 8889 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8904 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8908 | 12 | — | 0120-giac-3.js |
| historyItem | 8921 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8984 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9010 | 16 | — | 0120-giac-3.js |
| oneItems | 9033 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9034 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9035 | 11 | — | 0120-giac-3.js |
| oneLines | 9046 | 14 | — | 0120-giac-3.js |
| edgeFade | 9062 | 6 | — | 0120-giac-3.js |
| fadeSel | 9072 | 1 | — | 0120-giac-3.js |
| fadesIn | 9073 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9086 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9098 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9129 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9181 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9182 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9190 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9225 | 1 | — | 0120-giac-3.js |
| historyMenu | 9226 | 93 | — | 0120-giac-3.js |
| functionOfX | 9322 | 8 | — | 0120-giac-3.js |
| outerParens | 9331 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9350 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9409 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9419 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9429 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9442 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9447 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9459 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9461 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9474 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9477 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9497 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9503 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9504 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9511 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9541 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9542 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9546 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9564 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9682 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9730 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9921 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9983 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10018 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10039 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11153 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11167 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11170 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11176 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11177 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11194 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11198 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11199 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11211 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11221 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11283 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11323 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11456 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11498 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11505 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11506 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11518 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11519 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11520 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11521 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11527 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11553 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11567 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11574 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11590 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11659 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11701 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11710 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11719 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11728 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11738 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11754 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11762 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11768 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11784 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11789 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11801 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11802 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11804 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11807 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11813 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11826 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11827 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11829 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11836 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11854 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11865 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11870 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11891 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11901 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11911 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11918 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11926 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11927 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11976 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11980 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11990 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12039 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12057 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12058 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12059 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12060 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12063 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12068 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12075 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12078 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12091 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12093 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12104 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12112 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12140 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12142 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12156 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12172 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12206 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12220 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12227 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12228 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12240 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12245 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12407 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12417 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12435 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12444 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12465 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12471 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12492 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12498 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12508 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12523 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12555 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12560 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12599 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12629 | 4 | — | 0150-a-line-of-the.js |
| layers | 12633 | 17 | — | 0150-a-line-of-the.js |
| panel | 12652 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12697 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12772 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12780 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12797 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12848 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12878 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12905 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12910 | 14 | — | 0160-examples.js |
| runStarter | 12924 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12934 | 1 | — | 0160-examples.js |
| useExample | 13076 | 4 | — | 0160-examples.js |
| openExamples | 13080 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13116 | 8 | — | 0170-catalogs.js |
| readCatalog | 13131 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13197 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13205 | 7 | — | 0170-catalogs.js |
| catName | 13253 | 1 | — | 0170-catalogs.js |
| openCatalog | 13423 | 68 | — | 0170-catalogs.js |
| localName | 13496 | 8 | — | 0170-catalogs.js |
| catalogRow | 13504 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13544 | 6 | — | 0170-catalogs.js |
| argSep | 13552 | 1 | — | 0170-catalogs.js |
| syntaxText | 13553 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13564 | 4 | — | 0170-catalogs.js |
| useItem | 13568 | 5 | — | 0170-catalogs.js |
| unitText | 13611 | 5 | — | 0170-catalogs.js |
| loadSugData | 13616 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13623 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13651 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13667 | 15 | — | 0170-catalogs.js |
| unitsIn | 13684 | 14 | — | 0170-catalogs.js |
| unitNote | 13698 | 1 | — | 0170-catalogs.js |
| conversionChips | 13736 | 13 | — | 0170-catalogs.js |
| nameChips | 13751 | 40 | — | 0170-catalogs.js |
| unitCategory | 13792 | 4 | — | 0170-catalogs.js |
| showSuggest | 13796 | 11 | — | 0170-catalogs.js |
| applySuggest | 13808 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13835 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13877 | 62 | — | 0170-catalogs.js |
| argContext | 13945 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13963 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14000 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14032 | 1 | — | 0180-plot.js |
| topParts | 14034 | 12 | — | 0180-plot.js |
| topEquals | 14047 | 9 | — | 0180-plot.js |
| polarText | 14057 | 1 | — | 0180-plot.js |
| lineItems | 14059 | 28 | — | 0180-plot.js |
| equal2dKey | 14091 | 1 | — | 0180-plot.js |
| equal2dFor | 14092 | 9 | — | 0180-plot.js |
| plotItems | 14101 | 7 | — | 0180-plot.js |
| itemDefines | 14111 | 1 | — | 0180-plot.js |
| boxKind | 14126 | 1 | — | 0180-plot.js |
| tRange | 14128 | 1 | — | 0180-plot.js |
| sampleCurve | 14130 | 28 | — | 0180-plot.js |
| marchCells | 14160 | 48 | — | 0180-plot.js |
| gridAxis | 14208 | 1 | — | 0180-plot.js |
| computeImplicit | 14210 | 50 | — | 0180-plot.js |
| implicitWindow | 14261 | 8 | — | 0180-plot.js |
| shownExpr | 14272 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14284 | 1 | — | 0190-sliders.js |
| fkLetters | 14287 | 4 | — | 0190-sliders.js |
| sliderLetters | 14291 | 10 | — | 0190-sliders.js |
| withSliders | 14302 | 4 | — | 0190-sliders.js |
| sliderOf | 14309 | 9 | — | 0190-sliders.js |
| sliderSet | 14318 | 5 | — | 0190-sliders.js |
| sliderValues | 14323 | 5 | — | 0190-sliders.js |
| sliderShown | 14328 | 1 | — | 0190-sliders.js |
| sliderBox | 14331 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14459 | 22 | — | 0190-sliders.js |
| sliderGif | 14483 | 39 | — | 0190-sliders.js |
| frameWithBand | 14523 | 12 | — | 0190-sliders.js |
| closedCurve | 14537 | 6 | — | 0190-sliders.js |
| selfCrossings | 14549 | 35 | — | 0190-sliders.js |
| crossesItself | 14584 | 40 | — | 0190-sliders.js |
| polarCover | 14633 | 42 | — | 0190-sliders.js |
| overlapShare | 14675 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14715 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14746 | 1 | — | 0190-sliders.js |
| curveValue | 14747 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14768 | 23 | — | 0190-sliders.js |
| computeCurves | 14791 | 12 | — | 0190-sliders.js |
| curvesBox | 14804 | 8 | — | 0190-sliders.js |
| drawCurves | 14812 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14832 | 10 | — | 0190-sliders.js |
| openPlot | 14842 | 213 | — | 0190-sliders.js |
| openPlotWith | 15063 | 30 | — | 0190-sliders.js |
| askEngine | 15098 | 4 | — | 0190-sliders.js |
| askNumber | 15107 | 4 | — | 0190-sliders.js |
| askText | 15113 | 1 | — | 0190-sliders.js |
| withoutC | 15117 | 8 | — | 0190-sliders.js |
| applyPending | 15126 | 45 | — | 0190-sliders.js |
| compute | 15171 | 98 | — | 0190-sliders.js |
| autoView | 15269 | 50 | — | 0190-sliders.js |
| ctlRoom | 15320 | 4 | — | 0190-sliders.js |
| withoutRoom | 15325 | 5 | — | 0190-sliders.js |
| gifRoom | 15331 | 5 | — | 0190-sliders.js |
| niceStep | 15336 | 6 | — | 0190-sliders.js |
| fmt | 15343 | 7 | — | 0190-sliders.js |
| gridValues | 15352 | 8 | — | 0190-sliders.js |
| viewOk | 15361 | 4 | — | 0190-sliders.js |
| draw | 15365 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15476 | 27 | — | 0190-sliders.js |
| shortValue | 15505 | 10 | — | 0190-sliders.js |
| zoom | 15515 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15546 | 134 | — | 0190-sliders.js |
| showPoint | 15680 | 22 | — | 0190-sliders.js |
| setItems | 15703 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15735 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15783 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15784 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15789 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15805 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15809 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15810 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15825 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15854 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15868 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15893 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15955 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15960 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15961 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15963 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15967 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15979 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15993 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15999 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16008 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16034 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16052 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16076 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16088 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16097 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16100 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16102 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16110 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16130 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16153 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16161 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16163 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16177 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16203 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16205 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16211 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16226 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16234 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16236 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16256 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16279 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16285 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16292 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16314 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16345 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16351 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16361 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16393 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16413 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16415 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16425 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16443 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16451 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16458 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16475 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16487 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16500 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16502 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16507 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16513 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16514 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16516 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16517 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16524 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16534 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16542 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16594 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16615 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16620 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16628 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16643 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16675 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16744 | 65 | — | 0230-area.js |
| syncAreaBox | 16810 | 8 | — | 0230-area.js |
| setAreaOpen | 16820 | 11 | — | 0230-area.js |
| revToggled | 16833 | 11 | — | 0230-area.js |
| revFailed | 16852 | 6 | — | 0230-area.js |
| revLit | 16858 | 1 | — | 0230-area.js |
| revTo3d | 16859 | 25 | — | 0230-area.js |
| revHint | 16886 | 13 | — | 0230-area.js |
| revReady | 16901 | 7 | — | 0230-area.js |
| buildShapes | 16912 | 27 | — | 0230-area.js |
| buildShapes2d | 16939 | 1 | — | 0230-area.js |
| drawShape2d | 16942 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16954 | 23 | — | 0230-area.js |
| areaG | 16977 | 1 | — | 0230-area.js |
| areaTyped | 16981 | 1 | — | 0230-area.js |
| areaPairChanged | 16982 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17054 | 16 | — | 0230-area.js |
| findCrossings | 17074 | 44 | — | 0230-area.js |
| crossingsOver | 17121 | 12 | — | 0230-area.js |
| short | 17134 | 1 | — | 0230-area.js |
| splitRoots | 17136 | 8 | — | 0230-area.js |
| computeArea | 17147 | 12 | — | 0230-area.js |
| areaNotDrawn | 17160 | 10 | — | 0230-area.js |
| areaKey | 17171 | 4 | — | 0230-area.js |
| showAreaMode | 17175 | 7 | — | 0230-area.js |
| setAreaMode | 17182 | 11 | — | 0230-area.js |
| revealArea | 17194 | 9 | — | 0230-area.js |
| computeAreaOnly | 17204 | 95 | — | 0230-area.js |
| seriesY | 17301 | 11 | — | 0230-area.js |
| drawArea | 17312 | 88 | — | 0230-area.js |
| fmtK | 17401 | 5 | — | 0230-area.js |
| revState | 17407 | 4 | — | 0230-area.js |
| revUndoable | 17411 | 12 | — | 0230-area.js |
| revRestore | 17423 | 7 | — | 0230-area.js |
| revOpen | 17431 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17450 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17451 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17453 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17458 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17470 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17473 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17486 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17501 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17550 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17557 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17564 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17575 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17598 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17619 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17633 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17643 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17647 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17702 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17704 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17850 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17877 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17968 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18114 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18146 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18159 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18175 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18176 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18178 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18190 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18203 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18210 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18214 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18225 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18431 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18448 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18614 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18632 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18635 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18659 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18679 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18686 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18711 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18724 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18790 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18903 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18938 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18951 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18981 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19003 | 1 | — | 0260-volume.js |
| shapeTo3d | 19005 | 7 | — | 0260-volume.js |
| buildVolume3d | 19012 | 146 | — | 0260-volume.js |
| volumeAuto | 19160 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19172 | 7 | — | 0260-volume.js |
| drawSphere | 19181 | 26 | — | 0260-volume.js |
| clearVolume | 19208 | 8 | — | 0260-volume.js |
| setVolumeShade | 19218 | 15 | — | 0260-volume.js |
| solidNow | 19241 | 7 | — | 0260-volume.js |
| showSolidValues | 19248 | 17 | — | 0260-volume.js |
| solidRefresh | 19266 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19271 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19278 | 30 | — | 0260-volume.js |
| volumeSetup | 19309 | 10 | — | 0260-volume.js |
| realRegion | 19329 | 10 | — | 0260-volume.js |
| findRealRegion | 19339 | 58 | — | 0260-volume.js |
| signChanges | 19398 | 9 | — | 0260-volume.js |
| polar | 19407 | 1 | — | 0260-volume.js |
| regionExpr | 19410 | 6 | — | 0260-volume.js |
| regionNumeric | 19418 | 10 | — | 0260-volume.js |
| regionDigits | 19429 | 1 | — | 0260-volume.js |
| regionExact | 19435 | 1 | — | 0260-volume.js |
| regionIntegral | 19438 | 8 | — | 0260-volume.js |
| aboutValue | 19447 | 1 | — | 0260-volume.js |
| computeVolume | 19450 | 32 | — | 0260-volume.js |
| encOffer | 19485 | 9 | — | 0260-volume.js |
| computeSurface | 19496 | 71 | — | 0260-volume.js |
| encD | 19590 | 1 | — | 0260-volume.js |
| encGrid | 19592 | 5 | — | 0260-volume.js |
| encParts | 19598 | 22 | — | 0260-volume.js |
| encEdge | 19622 | 14 | — | 0260-volume.js |
| nearSimples | 19637 | 12 | — | 0260-volume.js |
| nearSimple | 19649 | 1 | — | 0260-volume.js |
| shiftSq | 19651 | 1 | — | 0260-volume.js |
| encValues | 19653 | 1 | — | 0260-volume.js |
| encRound | 19655 | 39 | — | 0260-volume.js |
| encRect | 19696 | 33 | — | 0260-volume.js |
| encSum | 19731 | 28 | — | 0260-volume.js |
| encNumeric | 19761 | 6 | — | 0260-volume.js |
| encText | 19768 | 12 | — | 0260-volume.js |
| encExpr | 19782 | 13 | — | 0260-volume.js |
| encIntegral | 19797 | 20 | — | 0260-volume.js |
| encRegion | 19820 | 34 | — | 0260-volume.js |
| computeEnclosed | 19855 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19945 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19946 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19959 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19971 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19992 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19994 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20094 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20167 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20184 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20184 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20186 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20194 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20209 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20217 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20223 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20258 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20268 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20280 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20364 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20370 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20379 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20458 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20460 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20469 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20494 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20525 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20591 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20611 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20624 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20635 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20636 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20642 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20700 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20701 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20701 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20702 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20703 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20704 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20705 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20742 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20756 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20757 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20763 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20787 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20796 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20831 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20838 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20841 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20848 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20866 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20873 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20901 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20907 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20908 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21098 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21111 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21161 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21169 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21185 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21219 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21237 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21238 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21245 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21251 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21263 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21268 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21283 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21302 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21323 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21373 | 10 | — | 0290-3d-plot-1.js |
| labText | 21384 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21387 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21388 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21399 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21414 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21419 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21438 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21453 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21482 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21484 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21486 | 1 | — | 0290-3d-plot-1.js |
| digits | 21488 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21498 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21502 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21509 | 29 | — | 0290-3d-plot-1.js |
| digText | 21539 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21548 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21550 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21552 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21556 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21568 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21648 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21657 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21673 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21680 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21853 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21880 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21909 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21930 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21942 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21955 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21968 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22026 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22029 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22058 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22136 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22167 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22208 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22253 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22260 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22266 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22275 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22280 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22286 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22287 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22288 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22292 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22293 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22294 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22302 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22354 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22378 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22435 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22465 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22498 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22522 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22529 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22588 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22595 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22806 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22825 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22868 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22871 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22872 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22874 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22878 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22884 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22999 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23048 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23068 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23203 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23216 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23273 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23394 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23559 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23602 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23803 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23824 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23826 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23837 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23856 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23887 | 1 | — | 0310-3d-plot-3.js |
| pp | 23889 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23892 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23899 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23909 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23916 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23954 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23994 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24002 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24009 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24039 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24041 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24048 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24065 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24079 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24154 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24269 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24339 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24368 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24421 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24446 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24505 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24517 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24769 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24773 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25560 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25573 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25594 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25625 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25845 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25846 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25848 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25857 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25858 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25860 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25863 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25864 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25870 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25881 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25882 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25895 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25928 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25942 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25962 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25985 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26009 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26029 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26046 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26051 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26057 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26071 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26072 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26089 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26115 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26129 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26153 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26166 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26193 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26736 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26742 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26746 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26747 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26748 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26754 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26773 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26831 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26835 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26841 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26849 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26862 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27067 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27124 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27127 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27130 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27131 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27132 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27158 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27165 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27177 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27186 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27206 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27229 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27235 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27239 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27258 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27296 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27340 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27374 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27376 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27377 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27383 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27385 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27397 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27410 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27422 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27433 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27452 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27465 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27487 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27494 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27506 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27511 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27556 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27584 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27599 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27647 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27895 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27920 | 14 | — | 0380-user-definitions.js |
| noteNames | 27935 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27954 | 8 | — | 0380-user-definitions.js |
| noArgument | 27963 | 1 | — | 0380-user-definitions.js |
| savedForm | 27965 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27970 | 30 | — | 0380-user-definitions.js |
| renameDef | 28004 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28015 | 5 | — | 0380-user-definitions.js |
| defsNow | 28053 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28059 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28075 | 1 | — | 0380-user-definitions.js |
| openDefs | 28076 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28231 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28239 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28258 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28286 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28296 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28297 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28306 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28317 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28327 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28371 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28392 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28404 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28417 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28430 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28431 | 28 | — | 0400-history-search-selection.js |
| selKey | 28464 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28465 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28489 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28514 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28522 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28551 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28559 | 12 | — | 0400-history-search-selection.js |
| selMore | 28571 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28644 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28649 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28661 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28662 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28678 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28687 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28717 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28731 | 7 | — | 0410-memory-keys.js |
| showMemory | 28738 | 10 | — | 0410-memory-keys.js |
| memOp | 28754 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28773 | 1 | — | 0410-memory-keys.js |
| memRecall | 28782 | 3 | — | 0410-memory-keys.js |
| memAdd | 28787 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28857 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28871 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28888 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28893 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28910 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28920 | 5 | — | 0420-what-is-new.js |
| CARDS | 28927 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28935 | 5 | — | 0420-what-is-new.js |
| closeNews | 28942 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28943 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28987 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29010 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29011 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29014 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29025 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29027 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29055 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29061 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29069 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29074 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29083 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29133 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29135 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29151 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29161 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29171 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29179 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29181 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29202 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29224 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29242 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29251 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29268 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29271 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29277 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29286 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29296 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29307 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29332 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29336 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29343 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29364 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29365 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29379 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29385 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29391 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29406 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29510 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29517 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29545 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29551 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29560 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29567 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29574 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29580 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29585 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29590 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29591 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29592 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29601 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29606 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29617 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29624 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29648 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29651 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29668 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29699 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29709 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29714 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29717 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29720 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29724 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29735 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29754 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29976 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29993 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29995 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30003 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30007 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30014 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30023 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30030 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30037 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30060 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30061 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30065 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30077 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30091 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30153 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30186 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30273 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30286 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30323 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30325 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30327 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30330 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30337 | 1 | — | 0440-everyday-calculations.js |
| grown | 30340 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30342 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30421 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30423 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30462 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30469 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30471 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30472 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30474 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30474 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30476 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30478 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30481 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30485 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30485 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30487 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30488 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30489 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30491 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30493 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30506 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30510 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30511 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30515 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30574 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30584 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30594 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30692 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30766 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30815 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30892 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30936 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30946 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31006 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31013 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31015 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31035 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31036 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31037 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31039 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31042 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31043 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31089 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31104 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31108 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31114 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31120 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31167 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31183 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31185 | 5 | — | 0460-statistics-1.js |
| statNum | 31191 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31206 | 5 | — | 0460-statistics-1.js |
| statVal | 31215 | 4 | — | 0460-statistics-1.js |
| statPlain | 31227 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31238 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31250 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31262 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31275 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31282 | 4 | — | 0460-statistics-1.js |
| statMedian | 31292 | 1 | — | 0460-statistics-1.js |
| statSum | 31296 | 5 | — | 0460-statistics-1.js |
| statOne | 31302 | 17 | — | 0460-statistics-1.js |
| allSame | 31322 | 1 | — | 0460-statistics-1.js |
| statLine | 31325 | 17 | — | 0460-statistics-1.js |
| statR2 | 31344 | 10 | — | 0460-statistics-1.js |
| statModels | 31355 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31472 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31486 | 1 | — | 0460-statistics-1.js |
| notePut | 31487 | 1 | — | 0460-statistics-1.js |
| noteSum | 31488 | 1 | — | 0460-statistics-1.js |
| cellPut | 31491 | 1 | — | 0460-statistics-1.js |
| cellSum | 31492 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31493 | 21 | — | 0460-statistics-1.js |
| slipKey | 31542 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31544 | 155 | — | 0460-statistics-1.js |
| importDecode | 31716 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31734 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31755 | 7 | — | 0460-statistics-1.js |
| importParse | 31763 | 33 | — | 0460-statistics-1.js |
| importFailText | 31796 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31810 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31825 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31901 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31925 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31931 | 2 | — | 0460-statistics-1.js |
| noteWord | 31935 | 1 | — | 0460-statistics-1.js |
| noteUses | 31937 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31951 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32641 | 9 | — | 0470-statistics-2.js |
| DISTS | 32651 | 7 | — | 0470-statistics-2.js |
| distCheck | 32660 | 7 | — | 0470-statistics-2.js |
| distPdf | 32668 | 14 | — | 0470-statistics-2.js |
| distMoments | 32703 | 7 | — | 0470-statistics-2.js |
| distRange | 32710 | 8 | — | 0470-statistics-2.js |
| distExpr | 32724 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32739 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32759 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32802 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32830 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32846 | 8 | — | 0470-statistics-2.js |
| tickNum | 32854 | 1 | — | 0470-statistics-2.js |
| binStep | 32858 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32869 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32871 | 1 | — | 0470-statistics-2.js |
| statsNow | 32877 | 1 | — | 0470-statistics-2.js |
| statsWith | 32884 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32896 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32919 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32933 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33687 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33693 | 5 | — | 0470-statistics-2.js |
| unitKind | 33711 | 1 | — | 0470-statistics-2.js |
| convUnits | 33714 | 1 | — | 0470-statistics-2.js |
| unitShort | 33716 | 1 | — | 0470-statistics-2.js |
| unitName | 33718 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33720 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33721 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33723 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33725 | 4 | — | 0470-statistics-2.js |
| plainText | 33735 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33737 | 6 | — | 0470-statistics-2.js |
| currencySign | 33744 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33751 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33753 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33756 | 1 | — | 0470-statistics-2.js |
| unitParts | 33758 | 13 | — | 0470-statistics-2.js |
| unitWords | 33772 | 1 | — | 0470-statistics-2.js |
| unitFind | 33774 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33796 | 33 | — | 0470-statistics-2.js |
| openConverter | 33831 | 5 | — | 0470-statistics-2.js |
| convertPane | 33843 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33850 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34314 | 1 | — | 0480-tools-1.js |
| toolMatches | 34315 | 6 | — | 0480-tools-1.js |
| toolTexts | 34326 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34339 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34348 | 4 | — | 0480-tools-1.js |
| toolMoment | 34357 | 1 | — | 0480-tools-1.js |
| toolCopy | 34358 | 1 | — | 0480-tools-1.js |
| toolKeep | 34359 | 1 | — | 0480-tools-1.js |
| toolMemo | 34361 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34362 | 1 | — | 0480-tools-1.js |
| itApi | 34363 | 8 | — | 0480-tools-1.js |
| loadCAD | 34372 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34378 | 4 | — | 0480-tools-1.js |
| cadApi | 34382 | 12 | — | 0480-tools-1.js |
| openCAD | 34394 | 4 | — | 0480-tools-1.js |
| pickCad | 34400 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34425 | 8 | — | 0480-tools-1.js |
| cadArrived | 34433 | 26 | — | 0480-tools-1.js |
| loadAR | 34460 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34463 | 4 | — | 0480-tools-1.js |
| arApi | 34469 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34476 | 3 | — | 0480-tools-1.js |
| loadTech | 34482 | 4 | — | 0480-tools-1.js |
| jsonOf | 34486 | 1 | — | 0480-tools-1.js |
| techApi | 34487 | 23 | — | 0480-tools-1.js |
| openTech | 34510 | 3 | — | 0480-tools-1.js |
| openToolLine | 34514 | 1 | — | 0480-tools-1.js |
| itKindOf | 34519 | 17 | — | 0480-tools-1.js |
| itWork | 34536 | 4 | — | 0480-tools-1.js |
| itPreview | 34541 | 8 | — | 0480-tools-1.js |
| itCommit | 34550 | 13 | — | 0480-tools-1.js |
| updateItBand | 34566 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34582 | 3 | — | 0480-tools-1.js |
| useTool | 34585 | 11 | — | 0480-tools-1.js |
| toolRow | 34596 | 5 | — | 0480-tools-1.js |
| openTools | 34601 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34667 | 2 | — | 0480-tools-1.js |
| PV | 34670 | 23 | — | 0480-tools-1.js |
| PHYS | 34695 | 146 | — | 0480-tools-1.js |
| sigDigits | 34842 | 8 | — | 0480-tools-1.js |
| sigRound | 34854 | 17 | — | 0480-tools-1.js |
| unitShow | 34872 | 1 | — | 0480-tools-1.js |
| supNum | 34873 | 1 | — | 0480-tools-1.js |
| unitDim | 34876 | 8 | — | 0480-tools-1.js |
| closedExpr | 34887 | 1 | — | 0480-tools-1.js |
| physValue | 34888 | 16 | — | 0480-tools-1.js |
| physParse | 34905 | 6 | — | 0480-tools-1.js |
| physAsk | 34924 | 1 | — | 0480-tools-1.js |
| physGate | 34926 | 21 | — | 0480-tools-1.js |
| physSolve | 34947 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34999 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35196 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35197 | 1 | — | 0480-tools-1.js |
| prRng | 35200 | 5 | — | 0480-tools-1.js |
| prGcd | 35205 | 1 | — | 0480-tools-1.js |
| prQ | 35206 | 1 | — | 0480-tools-1.js |
| prQtext | 35207 | 1 | — | 0480-tools-1.js |
| prPoly | 35210 | 9 | — | 0480-tools-1.js |
| prMake | 35220 | 75 | — | 0480-tools-1.js |
| prSteps | 35296 | 1 | — | 0480-tools-1.js |
| prAsk | 35297 | 6 | — | 0480-tools-1.js |
| prAnswer | 35304 | 8 | — | 0480-tools-1.js |
| prParts | 35313 | 7 | — | 0480-tools-1.js |
| prJudge | 35321 | 23 | — | 0480-tools-1.js |
| prHint | 35345 | 11 | — | 0480-tools-1.js |
| prRedo | 35356 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35357 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35358 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35362 | 2 | — | 0480-tools-1.js |
| prIsIT | 35364 | 1 | — | 0480-tools-1.js |
| prSub | 35365 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35366 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35367 | 76 | — | 0480-tools-1.js |
| prAskIT | 35443 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35469 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35481 | 18 | — | 0480-tools-1.js |
| prHintIT | 35500 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35528 | 32 | — | 0480-tools-1.js |
| itGoName | 35676 | 6 | — | 0490-tools-2.js |
| itGo | 35682 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35687 | 23 | — | 0490-tools-2.js |
| openITIndex | 35710 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35724 | 13 | — | 0490-tools-2.js |
| prPrint | 35737 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35747 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35857 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35941 | 1 | — | 0490-tools-2.js |
| cardOf | 35950 | 1 | — | 0490-tools-2.js |
| levelName | 35951 | 1 | — | 0490-tools-2.js |
| openLearn | 35952 | 30 | — | 0490-tools-2.js |
| cardGraph | 35983 | 37 | — | 0490-tools-2.js |
| cardExample | 36024 | 18 | — | 0490-tools-2.js |
| cardSection | 36042 | 1 | — | 0490-tools-2.js |
| symLearned | 36059 | 1 | — | 0490-tools-2.js |
| symDictInto | 36060 | 25 | — | 0490-tools-2.js |
| symExample | 36089 | 7 | — | 0490-tools-2.js |
| symSlider | 36097 | 28 | — | 0490-tools-2.js |
| openSymCard | 36126 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36153 | 33 | — | 0490-tools-2.js |
| openCard | 36187 | 34 | — | 0490-tools-2.js |
| autoArgs | 36222 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36223 | 27 | — | 0490-tools-2.js |
| keyWhere | 36254 | 8 | — | 0490-tools-2.js |
| howShown | 36262 | 1 | — | 0490-tools-2.js |
| howGo | 36263 | 1 | — | 0490-tools-2.js |
| howRow | 36264 | 9 | — | 0490-tools-2.js |
| cardForLine | 36274 | 24 | — | 0490-tools-2.js |
| cardKeys | 36299 | 1 | — | 0490-tools-2.js |
| cardHow | 36304 | 7 | — | 0490-tools-2.js |
| lsE | 36312 | 1 | — | 0490-tools-2.js |
| lsS | 36313 | 1 | — | 0490-tools-2.js |
| ownText | 36315 | 1 | — | 0490-tools-2.js |
| lessonFill | 36326 | 10 | — | 0490-tools-2.js |
| prHow | 36338 | 1 | — | 0490-tools-2.js |
| unitSheet | 36341 | 10 | — | 0490-tools-2.js |
| newestLine | 36354 | 1 | — | 0490-tools-2.js |
| openToolId | 36355 | 1 | — | 0490-tools-2.js |
| open3dTry | 36356 | 7 | — | 0490-tools-2.js |
| needLine | 36363 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36364 | 36 | — | 0490-tools-2.js |
| openAppCard | 36400 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36419 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36424 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36432 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36444 | 8 | — | 0500-lists.js |
| openLists | 36452 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36476 | 2 | — | 0510-result-actions.js |
| copyActs | 36478 | 1 | — | 0510-result-actions.js |
| valueSheet | 36479 | 6 | — | 0510-result-actions.js |
| resultSheet | 36493 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36506 | 7 | — | 0510-result-actions.js |
| keepResult | 36521 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36531 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36707 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36915 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36957 | 1 | — | 0520-settings.js |
| updateChips | 36958 | 12 | — | 0520-settings.js |
| fitBar | 36978 | 6 | — | 0520-settings.js |
| fitEntry | 37003 | 27 | — | 0520-settings.js |
| fieldInSight | 37032 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37042 | 10 | — | 0520-settings.js |
| precisionOther | 37053 | 6 | — | 0520-settings.js |
| cycle | 37059 | 7 | — | 0520-settings.js |
| quickNow | 37070 | 1 | — | 0520-settings.js |
| quickSheet | 37071 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37093 | 6 | — | 0520-settings.js |
| saveSettings | 37104 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37122 | 5 | — | 0530-about.js |
| shareApp | 37128 | 6 | — | 0530-about.js |
| sendFeedback | 37136 | 9 | — | 0530-about.js |
| openAbout | 37145 | 51 | — | 0530-about.js |
| loadLicenses | 37197 | 10 | — | 0530-about.js |
| openLicenses | 37207 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37236 | 1 | — | 0540-pro.js |
| proPrompt | 37242 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37279 | 5 | — | 0540-pro.js |
| openTerms | 37287 | 1 | — | 0540-pro.js |
| cautionLine | 37293 | 4 | — | 0540-pro.js |
| joinSentences | 37298 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37303 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37315 | 1 | — | 0540-pro.js |
| PRO_LINE | 37317 | 24 | — | 0540-pro.js |
| PRO_INFO | 37342 | 32 | — | 0540-pro.js |
| proFeatures | 37378 | 7 | — | 0540-pro.js |
| proIco | 37408 | 6 | — | 0540-pro.js |
| freeFeatures | 37415 | 6 | — | 0540-pro.js |
| openPro | 37421 | 7 | — | 0540-pro.js |
| proStrip | 37432 | 18 | — | 0540-pro.js |
| fillPro | 37450 | 78 | — | 0540-pro.js |
| buyPro | 37528 | 4 | — | 0540-pro.js |
| restorePro | 37532 | 5 | — | 0540-pro.js |
| proChanged | 37538 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37554 | 30 | — | 0550-export.js |
| plainNumber | 37589 | 4 | — | 0550-export.js |
| clearHistImport | 37601 | 4 | histImport | 0550-export.js |
| importHistory | 37605 | 6 | histImport | 0550-export.js |
| csvContext | 37626 | 6 | — | 0550-export.js |
| readContext | 37632 | 13 | — | 0550-export.js |
| mapSnapshot | 37645 | 1 | — | 0550-export.js |
| fitFormOk | 37650 | 1 | — | 0550-export.js |
| histArith | 37651 | 1 | — | 0550-export.js |
| histValueOk | 37652 | 1 | — | 0550-export.js |
| saysExact | 37655 | 1 | — | 0550-export.js |
| keptValueOk | 37656 | 1 | — | 0550-export.js |
| histDec | 37664 | 1 | — | 0550-export.js |
| histKindCell | 37672 | 1 | — | 0550-export.js |
| histValueCell | 37680 | 1 | — | 0550-export.js |
| histSolFits | 37683 | 9 | — | 0550-export.js |
| histValueFits | 37695 | 21 | — | 0550-export.js |
| histToolFromFile | 37720 | 15 | — | 0550-export.js |
| exprForm | 37739 | 1 | — | 0550-export.js |
| histKeyExpr | 37740 | 1 | — | 0550-export.js |
| histFromComma | 37742 | 7 | — | 0550-export.js |
| histFromFile | 37753 | 6 | — | 0550-export.js |
| histExprFromFile | 37762 | 4 | — | 0550-export.js |
| histMinute | 37768 | 1 | — | 0550-export.js |
| histFileSame | 37781 | 23 | — | 0550-export.js |
| histAnswerKey | 37807 | 6 | — | 0550-export.js |
| histSameLine | 37816 | 2 | — | 0550-export.js |
| renumberRead | 37822 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37837 | 6 | — | 0550-export.js |
| parseHistoryFile | 37844 | 98 | — | 0550-export.js |
| histCsvKey | 37967 | 1 | — | 0550-export.js |
| readHistoryFile | 37976 | 85 | histPinned | 0550-export.js |
| historyFileText | 38065 | 1 | — | 0550-export.js |
| exportHistory | 38068 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38092 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38097 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38105 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38115 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38121 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38130 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38148 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38178 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38201 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38213 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38224 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38262 | 7 | — | 0570-back-pause.js |
| resetKeys | 38273 | 5 | — | 0570-back-pause.js |
| resetSheet | 38278 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38303 | 12 | — | 0570-back-pause.js |
| undoReady | 38317 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38321 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38323 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38326 | 7 | — | 0570-back-pause.js |
| resetAll | 38333 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38363 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38372 | 23 | — | 0570-back-pause.js |
| defsOf | 38395 | 1 | — | 0570-back-pause.js |
| namesGone | 38397 | 10 | — | 0570-back-pause.js |
| putBackLater | 38410 | 7 | — | 0570-back-pause.js |
| lostSheet | 38419 | 10 | — | 0570-back-pause.js |
| resetUndo | 38429 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38490 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38499 | 4 | — | 0570-back-pause.js |
| plainObj | 38503 | 1 | — | 0570-back-pause.js |
| keptInner | 38505 | 1 | — | 0570-back-pause.js |
| nameOk | 38507 | 1 | — | 0570-back-pause.js |
| textOk | 38508 | 1 | — | 0570-back-pause.js |
| defVarOk | 38509 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38510 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38513 | 2 | — | 0570-back-pause.js |
| backupValue | 38516 | 57 | — | 0570-back-pause.js |
| backupCheck | 38576 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38625 | 4 | — | 0570-back-pause.js |
| utf8Size | 38650 | 10 | — | 0570-back-pause.js |
| megabytes | 38660 | 1 | — | 0570-back-pause.js |
| groupedInt | 38661 | 1 | — | 0570-back-pause.js |
| backupOver | 38663 | 35 | — | 0570-back-pause.js |
| backupData | 38699 | 24 | — | 0570-back-pause.js |
| backupExport | 38723 | 31 | — | 0570-back-pause.js |
| backupSaved | 38755 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38769 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38787 | 13 | — | 0570-back-pause.js |
| backupArrived | 38801 | 7 | — | 0570-back-pause.js |
| backupSheet | 38809 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38839 | 1 | — | 0570-back-pause.js |
| defineEach | 38841 | 13 | — | 0570-back-pause.js |
| backupApply | 38854 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38905 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38906 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38939 | 3 | — | 0580-boot.js |
| activeSkin | 38942 | 1 | — | 0580-boot.js |
| skinFace | 38944 | 6 | — | 0580-boot.js |
| openSettingAt | 38951 | 8 | — | 0580-boot.js |
| openThemes | 38960 | 5 | — | 0580-boot.js |
| closeSkinTip | 38970 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38971 | 21 | skinTip | 0580-boot.js |
| tellBars | 38995 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39005 | 7 | — | 0580-boot.js |
| addKeyHint | 39013 | 4 | — | 0580-boot.js |
| syncKeyHints | 39017 | 6 | — | 0580-boot.js |
| fitKeyHints | 39025 | 13 | — | 0580-boot.js |
| applyTheme | 39039 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39070 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39095 | 19 | — | 0580-boot.js |
| chooseLanguage | 39117 | 5 | — | 0580-boot.js |
| langAutoLabel | 39123 | 5 | — | 0580-boot.js |
| langAutoNote | 39128 | 1 | — | 0580-boot.js |
| setLanguage | 39129 | 25 | — | 0580-boot.js |
| boot | 39178 | 29 | — | 0580-boot.js |
| startupMark | 39212 | 8 | — | 0580-boot.js |
| startEngine | 39220 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
