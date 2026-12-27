# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,021、ページの関数の一番上の関数 1,785、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24572 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32686 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31702 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25989 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5707 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33596 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24316 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27443 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29509 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14655 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36449 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18018 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26658 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23401 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9661 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20707 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34741 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22394 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21479 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18241 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23193 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12094 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31298 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27840 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18805 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34438 | 146 | tools | 0480-tools-1.js |
| revShells | 17497 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17761 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5020 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15359 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12263 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1862 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2857 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1684 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11403 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1869 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2362 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28021 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8777 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2824 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28134 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31574 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1866 | 57 | 2 | keepLine, releaseKept |
| histSel | 1844 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1871 | 8 | 2 | liveCell, liveCellOff |
| page | 2153 | 8 | 2 | setPage, settingsChanged |
| sugData | 13405 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1846 | 5 | 2 | memAdd, memOp |
| backupTip | 38642 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1844 | 4 | 2 | closeNews, showNews |
| fromBand | 1872 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5636 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5636 | 3 | 2 | commit, commitWork |
| skinTip | 38707 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1844 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1871 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1942 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 933 | 1 | 2 | openSettings, saveSettings |
| livePending | 1870 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3577 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5636 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12752 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13405 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37340 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37950 | 1 | 2 | fileSaved, saveText |
| S | 898 | 81 | 1 | openSettings |
| NF | 965 | 46 | 1 | applyNumFmt |
| commaMode | 965 | 30 | 1 | applyNumFmt |
| engineReady | 3577 | 11 | 1 | startEngine |
| ansNos | 1702 | 10 | 1 | setAnsNos |
| PRO | 1244 | 6 | 1 | proChanged |
| dualKeys | 2362 | 6 | 1 | applyDualKeys |
| keysFolded | 2406 | 6 | 1 | foldKeys |
| rpnKeys | 2317 | 5 | 1 | buildKeypad |
| histTouching | 1885 | 4 | 1 | histTouchEnd |
| digitsSeen | 28931 | 4 | 1 | digitsMark |
| histReveal | 1875 | 3 | 1 | revealHistLine |
| pinch | 2002 | 3 | 1 | bindPinch |
| engineName | 36854 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1870 | 2 | 1 | showPreview |
| progEl | 2534 | 2 | 1 | progBand |
| rpnEl | 2734 | 2 | 1 | rpnPaint |
| previewTimer | 3577 | 2 | 1 | exprChanged |
| busyTimer | 5636 | 2 | 1 | commitWork |
| flashTimer | 6000 | 2 | 1 | flashRecorded |
| iRad | 15765 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 827 | 1 | — | 0040-settings.js |
| clampText | 828 | 1 | — | 0040-settings.js |
| textFactor | 829 | 1 | — | 0040-settings.js |
| textScale | 830 | 1 | — | 0040-settings.js |
| histScale | 831 | 1 | — | 0040-settings.js |
| wrapMode | 839 | 1 | — | 0040-settings.js |
| wrapChars | 840 | 1 | — | 0040-settings.js |
| applyWrap | 841 | 5 | — | 0040-settings.js |
| applyTextSize | 850 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 866 | 5 | refitT | 0040-settings.js |
| setTextFactor | 873 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 947 | 4 | — | 0050-number-format.js |
| localeFormat | 954 | 11 | — | 0050-number-format.js |
| groupLike | 972 | 14 | — | 0050-number-format.js |
| applyNumFmt | 987 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1019 | 14 | — | 0050-number-format.js |
| isDigit | 1033 | 1 | — | 0050-number-format.js |
| ungroupDots | 1039 | 5 | — | 0050-number-format.js |
| unApart | 1047 | 1 | — | 0050-number-format.js |
| toInternal | 1048 | 12 | — | 0050-number-format.js |
| basedPoint | 1061 | 1 | — | 0050-number-format.js |
| toDisplay | 1066 | 1 | — | 0050-number-format.js |
| answerDisplay | 1068 | 1 | — | 0050-number-format.js |
| withSigns | 1069 | 7 | — | 0050-number-format.js |
| displayed | 1076 | 8 | — | 0050-number-format.js |
| mathSource | 1101 | 13 | — | 0050-number-format.js |
| commaMath | 1115 | 17 | — | 0050-number-format.js |
| decSign | 1133 | 1 | — | 0050-number-format.js |
| digitSpaces | 1145 | 27 | — | 0050-number-format.js |
| groupedRun | 1175 | 11 | — | 0050-number-format.js |
| barsProblem | 1189 | 5 | — | 0050-number-format.js |
| formatProblem | 1195 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1245 | 8 | — | 0060-pro.js |
| proOffered | 1253 | 1 | — | 0060-pro.js |
| hasPro | 1254 | 1 | — | 0060-pro.js |
| proGate | 1325 | 6 | — | 0060-pro.js |
| maxPrecision | 1331 | 1 | — | 0060-pro.js |
| try3dLeft | 1341 | 4 | — | 0060-pro.js |
| can3d | 1345 | 1 | — | 0060-pro.js |
| may3d | 1347 | 1 | — | 0060-pro.js |
| open3dOk | 1349 | 6 | — | 0060-pro.js |
| startTry3d | 1355 | 6 | — | 0060-pro.js |
| endTry3d | 1362 | 7 | — | 0060-pro.js |
| showTry3d | 1369 | 1 | — | 0060-pro.js |
| trycadLeft | 1374 | 1 | — | 0060-pro.js |
| trycadMark | 1378 | 1 | — | 0060-pro.js |
| trycadWasOn | 1379 | 1 | — | 0060-pro.js |
| cadOk | 1380 | 12 | — | 0060-pro.js |
| endTrycad | 1392 | 6 | — | 0060-pro.js |
| left3d | 1400 | 6 | — | 0060-pro.js |
| reviewApi | 1430 | 4 | — | 0060-pro.js |
| reviewRec | 1434 | 1 | — | 0060-pro.js |
| installTime | 1442 | 6 | — | 0060-pro.js |
| reviewWhy | 1449 | 22 | — | 0060-pro.js |
| reviewMoment | 1472 | 6 | — | 0060-pro.js |
| askReview | 1478 | 6 | — | 0060-pro.js |
| reviewNote | 1484 | 1 | — | 0060-pro.js |
| noteUse | 1490 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1495 | 9 | — | 0060-pro.js |
| reviewDone | 1505 | 7 | — | 0060-pro.js |
| decimalsOnly | 1519 | 1 | — | 0060-pro.js |
| withFraction | 1521 | 1 | — | 0060-pro.js |
| optsFor | 1522 | 4 | — | 0060-pro.js |
| addNotes | 1529 | 4 | — | 0060-pro.js |
| exactBeside | 1536 | 4 | — | 0060-pro.js |
| plainerForms | 1540 | 18 | — | 0060-pro.js |
| engineOpts | 1558 | 7 | — | 0060-pro.js |
| timeLimit | 1589 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1607 | 14 | — | 0070-history.js |
| histLineCheck | 1649 | 16 | — | 0070-history.js |
| validAnsNo | 1665 | 1 | — | 0070-history.js |
| histNoOf | 1683 | 1 | — | 0070-history.js |
| numberLines | 1686 | 6 | histNo | 0070-history.js |
| ansSkip | 1701 | 1 | — | 0070-history.js |
| setAnsNos | 1710 | 4 | ansNos | 0070-history.js |
| ansOf | 1716 | 13 | — | 0070-history.js |
| ansFollowHistory | 1731 | 9 | — | 0070-history.js |
| ansOfNow | 1741 | 7 | — | 0070-history.js |
| keepAsAns | 1750 | 15 | — | 0070-history.js |
| ansAgain | 1765 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1788 | 6 | — | 0070-history.js |
| ansNowAt | 1795 | 6 | — | 0070-history.js |
| toAsk | 1816 | 1 | — | 0070-history.js |
| askUses | 1817 | 16 | — | 0070-history.js |
| saveHistoryNow | 1834 | 1 | — | 0070-history.js |
| trimHistory | 1837 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1896 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1902 | 1 | — | 0080-elements-1.js |
| histUser | 1903 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1904 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1930 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1945 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1956 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1978 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1984 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2003 | 1 | — | 0080-elements-1.js |
| pinchApply | 2006 | 9 | — | 0080-elements-1.js |
| freezeLong | 2019 | 9 | — | 0080-elements-1.js |
| thawLong | 2028 | 1 | — | 0080-elements-1.js |
| bindPinch | 2029 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2139 | 1 | — | 0080-elements-1.js |
| makeKey | 2178 | 46 | — | 0080-elements-1.js |
| bindPress | 2227 | 25 | — | 0080-elements-1.js |
| openVarPop | 2255 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2267 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2273 | 1 | — | 0080-elements-1.js |
| symPage | 2277 | 23 | — | 0080-elements-1.js |
| symFields | 2301 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2318 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2364 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2387 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2388 | 12 | — | 0080-elements-1.js |
| foldKeys | 2407 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2423 | 35 | — | 0080-elements-1.js |
| setPage | 2458 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2471 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2484 | 9 | — | 0080-elements-1.js |
| progOn | 2504 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2505 | 4 | — | 0080-elements-1.js |
| progType | 2510 | 7 | — | 0080-elements-1.js |
| progInt | 2518 | 5 | — | 0080-elements-1.js |
| progParts | 2523 | 11 | — | 0080-elements-1.js |
| progBand | 2535 | 10 | progEl | 0080-elements-1.js |
| progSave | 2545 | 1 | — | 0080-elements-1.js |
| rpnClean | 2561 | 10 | — | 0080-elements-1.js |
| rpnItem | 2572 | 8 | — | 0080-elements-1.js |
| rpnLine | 2581 | 1 | — | 0080-elements-1.js |
| rpnFill | 2583 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2590 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2597 | 1 | — | 0080-elements-1.js |
| rpnSave | 2599 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2600 | 1 | — | 0080-elements-1.js |
| rpnKey | 2604 | 7 | — | 0080-elements-1.js |
| rpnArg | 2614 | 14 | — | 0080-elements-1.js |
| rpnWork | 2631 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2641 | 1 | — | 0080-elements-1.js |
| rpnTake | 2642 | 16 | — | 0080-elements-1.js |
| rpnOp | 2658 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2683 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2694 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2705 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2711 | 7 | — | 0080-elements-1.js |
| rpnShown | 2722 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2735 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2764 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2767 | 6 | — | 0080-elements-1.js |
| progRefresh | 2774 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2779 | 37 | — | 0080-elements-1.js |
| offerUndo | 2825 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2830 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2848 | 6 | — | 0080-elements-1.js |
| nfOpts | 2858 | 1 | — | 0080-elements-1.js |
| tgt | 2862 | 1 | — | 0080-elements-1.js |
| boxed | 2862 | 1 | — | 0080-elements-1.js |
| targetChanged | 2865 | 1 | — | 0080-elements-1.js |
| boxSelected | 2867 | 1 | — | 0080-elements-1.js |
| stepOver | 2869 | 1 | — | 0080-elements-1.js |
| insert | 2870 | 34 | — | 0080-elements-1.js |
| naturalKey | 2909 | 17 | — | 0080-elements-1.js |
| naturalMove | 2928 | 11 | — | 0080-elements-1.js |
| mlOn | 2947 | 1 | — | 0080-elements-1.js |
| mlSetup | 2958 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2989 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2991 | 1 | — | 0080-elements-1.js |
| mlFromField | 2995 | 22 | — | 0080-elements-1.js |
| mlPlain | 3017 | 5 | — | 0080-elements-1.js |
| mlChanged | 3024 | 9 | — | 0080-elements-1.js |
| mlText | 3033 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3034 | 2 | — | 0080-elements-1.js |
| mlWords | 3037 | 5 | — | 0080-elements-1.js |
| mlInsert | 3043 | 14 | — | 0080-elements-1.js |
| mlAction | 3058 | 8 | — | 0080-elements-1.js |
| action | 3066 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3156 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3275 | 14 | — | 0080-elements-1.js |
| autosize | 3289 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3311 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3318 | 15 | — | 0080-elements-1.js |
| revealX | 3333 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3356 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3391 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3392 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3428 | 1 | — | 0086-key-modes.js |
| kmParen | 3430 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3436 | 5 | — | 0086-key-modes.js |
| kmBuild | 3441 | 12 | — | 0086-key-modes.js |
| firstModes | 3454 | 5 | — | 0086-key-modes.js |
| kmTitle | 3459 | 1 | — | 0086-key-modes.js |
| kmChoose | 3460 | 5 | — | 0086-key-modes.js |
| kmSet | 3465 | 4 | — | 0086-key-modes.js |
| kmSync | 3470 | 23 | — | 0086-key-modes.js |
| kmLeave | 3494 | 1 | — | 0086-key-modes.js |
| focusExpr | 3495 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3509 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3528 | 9 | — | 0090-elements-2.js |
| givenExpr | 3544 | 23 | — | 0090-elements-2.js |
| normalizeField | 3567 | 7 | — | 0090-elements-2.js |
| noteField | 3584 | 9 | — | 0090-elements-2.js |
| stepField | 3593 | 13 | — | 0090-elements-2.js |
| syncTyping | 3608 | 1 | — | 0090-elements-2.js |
| exprChanged | 3609 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3630 | 1 | — | 0090-elements-2.js |
| asRead | 3631 | 1 | — | 0090-elements-2.js |
| treeProblem | 3633 | 23 | — | 0090-elements-2.js |
| isOpen | 3657 | 1 | — | 0090-elements-2.js |
| updateMathView | 3661 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3694 | 9 | — | 0090-elements-2.js |
| mathMarks | 3706 | 9 | — | 0090-elements-2.js |
| naturalSource | 3719 | 8 | — | 0090-elements-2.js |
| revealAt | 3727 | 10 | — | 0090-elements-2.js |
| revealIn | 3738 | 5 | — | 0090-elements-2.js |
| inputNotes | 3789 | 72 | — | 0090-elements-2.js |
| withNotes | 3863 | 10 | — | 0090-elements-2.js |
| previewFor | 3875 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3900 | 9 | — | 0090-elements-2.js |
| previewRefs | 3912 | 9 | — | 0090-elements-2.js |
| stopPreview | 3923 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3924 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3963 | 17 | — | 0090-elements-2.js |
| resultOf | 3982 | 1 | — | 0090-elements-2.js |
| shownText | 3983 | 6 | — | 0090-elements-2.js |
| displayResult | 3989 | 7 | — | 0090-elements-2.js |
| copyResultText | 3998 | 5 | — | 0090-elements-2.js |
| latexOf | 4006 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4040 | 20 | — | 0090-elements-2.js |
| ungroupText | 4062 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4068 | 4 | — | 0090-elements-2.js |
| resultText | 4072 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4083 | 40 | — | 0090-elements-2.js |
| supText | 4136 | 1 | — | 0090-elements-2.js |
| topApprox | 4138 | 13 | — | 0090-elements-2.js |
| answerWords | 4154 | 6 | — | 0090-elements-2.js |
| resultLines | 4161 | 7 | — | 0090-elements-2.js |
| hasUnits | 4169 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4175 | 7 | — | 0090-elements-2.js |
| numberNodes | 4185 | 41 | — | 0090-elements-2.js |
| plainInto | 4227 | 14 | — | 0090-elements-2.js |
| groupText | 4247 | 14 | — | 0090-elements-2.js |
| mathWords | 4265 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4329 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4360 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4397 | 7 | — | 0090-elements-2.js |
| showResult | 4404 | 20 | — | 0090-elements-2.js |
| showReply | 4424 | 1 | — | 0090-elements-2.js |
| fitLines | 4427 | 33 | — | 0090-elements-2.js |
| isMathWord | 4463 | 1 | — | 0090-elements-2.js |
| mathResult | 4466 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4677 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4678 | 6 | — | 0090-elements-2.js |
| argName | 4764 | 8 | — | 0090-elements-2.js |
| argNames | 4772 | 1 | — | 0090-elements-2.js |
| kindText | 4773 | 7 | — | 0090-elements-2.js |
| localMessage | 4782 | 16 | — | 0090-elements-2.js |
| sayable | 4806 | 1 | — | 0090-elements-2.js |
| POLE | 4807 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4808 | 1 | — | 0090-elements-2.js |
| typedCall | 4810 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4814 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4825 | 1 | — | 0100-giac-1.js |
| casKind | 4829 | 4 | — | 0100-giac-1.js |
| lateReply | 4833 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4835 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4848 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4849 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4859 | 7 | — | 0100-giac-1.js |
| casHint | 4867 | 13 | — | 0100-giac-1.js |
| casLoad | 4883 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4887 | 9 | — | 0100-giac-1.js |
| casFailText | 4898 | 1 | — | 0100-giac-1.js |
| casPlain | 4905 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4906 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4911 | 6 | — | 0100-giac-1.js |
| casChecks | 4920 | 1 | — | 0100-giac-1.js |
| casSame | 4921 | 1 | — | 0100-giac-1.js |
| casClose | 4921 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4922 | 1 | — | 0100-giac-1.js |
| casCheck | 4922 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4929 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4959 | 21 | — | 0100-giac-1.js |
| casAngled | 4985 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4991 | 16 | — | 0100-giac-1.js |
| casSigned | 5010 | 9 | — | 0100-giac-1.js |
| casTry | 5020 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5168 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5191 | 64 | — | 0100-giac-1.js |
| whyNone | 5256 | 6 | — | 0100-giac-1.js |
| topArgs | 5263 | 10 | — | 0100-giac-1.js |
| orderNote | 5275 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5278 | 1 | — | 0100-giac-1.js |
| engineForm | 5279 | 1 | — | 0100-giac-1.js |
| exactAgain | 5290 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5301 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5339 | 15 | — | 0100-giac-1.js |
| quantityName | 5354 | 1 | — | 0100-giac-1.js |
| dimText | 5356 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5368 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5378 | 11 | — | 0100-giac-1.js |
| targetOf | 5389 | 19 | — | 0100-giac-1.js |
| dimSum | 5409 | 1 | — | 0100-giac-1.js |
| powersOf | 5410 | 1 | — | 0100-giac-1.js |
| sourceOf | 5412 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5431 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5432 | 1 | — | 0100-giac-1.js |
| otherKind | 5433 | 1 | — | 0100-giac-1.js |
| nearKind | 5436 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5486 | 25 | — | 0100-giac-1.js |
| showPreview | 5519 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5531 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5532 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5533 | 39 | — | 0100-giac-1.js |
| inchHint | 5575 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5589 | 1 | — | 0100-giac-1.js |
| symbolNote | 5592 | 21 | — | 0100-giac-1.js |
| inNote | 5614 | 4 | — | 0100-giac-1.js |
| inchNote | 5618 | 10 | — | 0100-giac-1.js |
| cutMessage | 5629 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5651 | 1 | — | 0100-giac-1.js |
| fieldStep | 5652 | 1 | — | 0100-giac-1.js |
| later | 5653 | 1 | — | 0100-giac-1.js |
| waits | 5654 | 1 | — | 0100-giac-1.js |
| commit | 5675 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5694 | 7 | — | 0100-giac-1.js |
| exactCame | 5704 | 3 | — | 0100-giac-1.js |
| commitWork | 5707 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5992 | 1 | — | 0100-giac-1.js |
| keptStale | 5993 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5997 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6001 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6011 | 12 | — | 0100-giac-1.js |
| keepLine | 6023 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6064 | 20 | — | 0100-giac-1.js |
| releaseKept | 6086 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6118 | 1 | — | 0100-giac-1.js |
| keptCut | 6125 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6176 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6201 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6233 | 16 | — | 0100-giac-1.js |
| definitionMade | 6249 | 27 | — | 0100-giac-1.js |
| setInput | 6276 | 12 | — | 0100-giac-1.js |
| hasAns | 6294 | 1 | — | 0110-giac-2.js |
| ansResolved | 6295 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6316 | 7 | — | 0110-giac-2.js |
| announce | 6348 | 7 | — | 0110-giac-2.js |
| formBoxes | 6381 | 1 | — | 0110-giac-2.js |
| cfRow | 6383 | 1 | — | 0110-giac-2.js |
| cfCol | 6384 | 1 | — | 0110-giac-2.js |
| cfOp | 6385 | 1 | — | 0110-giac-2.js |
| cfBig | 6386 | 1 | — | 0110-giac-2.js |
| cfT | 6387 | 1 | — | 0110-giac-2.js |
| cfLbl | 6388 | 1 | — | 0110-giac-2.js |
| textWidth | 6488 | 1 | — | 0110-giac-2.js |
| cfTeX | 6490 | 1 | — | 0110-giac-2.js |
| renderTeX | 6491 | 4 | — | 0110-giac-2.js |
| scanBox | 6499 | 11 | — | 0110-giac-2.js |
| boxText | 6511 | 5 | — | 0110-giac-2.js |
| asUnknown | 6519 | 5 | — | 0110-giac-2.js |
| formUnknown | 6527 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6529 | 9 | — | 0110-giac-2.js |
| formVar | 6539 | 5 | — | 0110-giac-2.js |
| formValue | 6544 | 10 | — | 0110-giac-2.js |
| eqNames | 6555 | 4 | — | 0110-giac-2.js |
| countEq | 6559 | 1 | — | 0110-giac-2.js |
| formProblems | 6561 | 36 | — | 0110-giac-2.js |
| formMissing | 6598 | 9 | — | 0110-giac-2.js |
| openForm | 6608 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6731 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6793 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6817 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6867 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6871 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6906 | 7 | — | 0110-giac-2.js |
| showCellPos | 6913 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6918 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6947 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6957 | 1 | — | 0110-giac-2.js |
| buildEquations | 6958 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6992 | 2 | — | 0110-giac-2.js |
| removeEquation | 6994 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7005 | 6 | — | 0110-giac-2.js |
| eqSide | 7012 | 5 | — | 0110-giac-2.js |
| solveExpr | 7017 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7031 | 4 | — | 0110-giac-2.js |
| closeForm | 7035 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7047 | 4 | — | 0110-giac-2.js |
| focusBox | 7054 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7063 | 11 | — | 0110-giac-2.js |
| formEnter | 7077 | 17 | — | 0110-giac-2.js |
| formChanged | 7094 | 68 | — | 0110-giac-2.js |
| revealResult | 7166 | 14 | — | 0110-giac-2.js |
| formInsert | 7181 | 17 | — | 0110-giac-2.js |
| formCalculate | 7198 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7231 | 8 | — | 0110-giac-2.js |
| formRestore | 7239 | 8 | — | 0110-giac-2.js |
| formRemember | 7248 | 19 | — | 0110-giac-2.js |
| keepDraft | 7270 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7275 | 5 | — | 0110-giac-2.js |
| formStep | 7281 | 14 | — | 0110-giac-2.js |
| formClear | 7295 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7306 | 23 | — | 0110-giac-2.js |
| matrixCells | 7330 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7340 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7353 | 8 | — | 0110-giac-2.js |
| tableIn | 7370 | 18 | — | 0110-giac-2.js |
| splitRow | 7388 | 1 | — | 0110-giac-2.js |
| pasteValue | 7404 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7412 | 10 | — | 0110-giac-2.js |
| pastedValues | 7423 | 7 | — | 0110-giac-2.js |
| pastedCells | 7431 | 8 | — | 0110-giac-2.js |
| pasteText | 7441 | 6 | — | 0110-giac-2.js |
| clipApi | 7450 | 1 | — | 0110-giac-2.js |
| clipShow | 7453 | 4 | — | 0110-giac-2.js |
| clipLook | 7457 | 8 | — | 0110-giac-2.js |
| clipPaste | 7465 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7478 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7547 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7556 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7585 | 27 | — | 0110-giac-2.js |
| parseBlock | 7613 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7627 | 21 | — | 0110-giac-2.js |
| formPaste | 7648 | 28 | — | 0110-giac-2.js |
| splitTop | 7678 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7689 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7732 | 9 | — | 0110-giac-2.js |
| hasX | 7747 | 1 | — | 0110-giac-2.js |
| r6 | 7748 | 1 | — | 0110-giac-2.js |
| eqVars | 7749 | 4 | — | 0110-giac-2.js |
| formGraphable | 7753 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7773 | 12 | — | 0110-giac-2.js |
| around | 7785 | 1 | — | 0110-giac-2.js |
| pairText | 7786 | 1 | — | 0110-giac-2.js |
| formGraph | 7787 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7871 | 11 | — | 0120-giac-3.js |
| plotSystem | 7883 | 15 | — | 0120-giac-3.js |
| matrixRows | 7909 | 15 | — | 0120-giac-3.js |
| graphRoute | 7924 | 39 | — | 0120-giac-3.js |
| graphOf | 7963 | 23 | — | 0120-giac-3.js |
| graphLabel | 7987 | 2 | — | 0120-giac-3.js |
| plottable | 7994 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8003 | 1 | — | 0120-giac-3.js |
| beforeClose | 8005 | 4 | — | 0120-giac-3.js |
| selectBox | 8011 | 17 | — | 0120-giac-3.js |
| firstPart | 8030 | 1 | — | 0120-giac-3.js |
| referenceParts | 8044 | 1 | — | 0120-giac-3.js |
| referenceText | 8045 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8046 | 1 | — | 0120-giac-3.js |
| lineRefs | 8048 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8049 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8076 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8098 | 1 | — | 0120-giac-3.js |
| asValue | 8101 | 1 | — | 0120-giac-3.js |
| refsPut | 8103 | 23 | — | 0120-giac-3.js |
| putAns | 8132 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8143 | 1 | — | 0120-giac-3.js |
| isOwnName | 8154 | 1 | — | 0120-giac-3.js |
| ansApart | 8155 | 1 | — | 0120-giac-3.js |
| ansFixed | 8156 | 12 | — | 0120-giac-3.js |
| ansNot | 8168 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8182 | 1 | — | 0120-giac-3.js |
| hasConstant | 8215 | 4 | — | 0120-giac-3.js |
| rowValue | 8220 | 9 | — | 0120-giac-3.js |
| insertText | 8233 | 1 | — | 0120-giac-3.js |
| wrapValue | 8234 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8237 | 7 | — | 0120-giac-3.js |
| roundHowText | 8245 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8251 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8257 | 1 | — | 0120-giac-3.js |
| sureZeros | 8262 | 5 | — | 0120-giac-3.js |
| farFrom | 8268 | 8 | — | 0120-giac-3.js |
| halfUlp | 8277 | 1 | — | 0120-giac-3.js |
| keptValue | 8285 | 10 | — | 0120-giac-3.js |
| applyUnc | 8297 | 1 | — | 0120-giac-3.js |
| settlePM | 8302 | 1 | — | 0120-giac-3.js |
| settleUnc | 8307 | 23 | — | 0120-giac-3.js |
| pmRight | 8347 | 1 | — | 0120-giac-3.js |
| lossKind | 8348 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8363 | 1 | — | 0120-giac-3.js |
| lossFound | 8367 | 18 | — | 0120-giac-3.js |
| settleLoss | 8387 | 35 | — | 0120-giac-3.js |
| lossPreview | 8424 | 6 | — | 0120-giac-3.js |
| decParts | 8432 | 1 | — | 0120-giac-3.js |
| sigDigits | 8434 | 1 | — | 0120-giac-3.js |
| roundSig | 8436 | 1 | — | 0120-giac-3.js |
| decAgree | 8438 | 1 | — | 0120-giac-3.js |
| curPrecision | 8440 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8444 | 1 | — | 0120-giac-3.js |
| ansBack | 8460 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8478 | 1 | — | 0120-giac-3.js |
| bigGet | 8484 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8487 | 1 | — | 0120-giac-3.js |
| bigTried | 8488 | 1 | — | 0120-giac-3.js |
| hpGet | 8489 | 1 | — | 0120-giac-3.js |
| selUnc | 8493 | 5 | — | 0120-giac-3.js |
| lineUsable | 8499 | 1 | — | 0120-giac-3.js |
| refApprox | 8501 | 7 | — | 0120-giac-3.js |
| refineRefs | 8512 | 36 | — | 0120-giac-3.js |
| askExact | 8558 | 8 | — | 0120-giac-3.js |
| askValue | 8566 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8576 | 23 | — | 0120-giac-3.js |
| knowSure | 8601 | 26 | — | 0120-giac-3.js |
| sureRefs | 8628 | 6 | — | 0120-giac-3.js |
| lineAgain | 8639 | 1 | — | 0120-giac-3.js |
| ungrouped | 8640 | 1 | — | 0120-giac-3.js |
| bigExact | 8641 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8682 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8694 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8700 | 4 | — | 0120-giac-3.js |
| insertResult | 8705 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8744 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8753 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8755 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8761 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8762 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8770 | 1 | — | 0120-giac-3.js |
| renderHistory | 8778 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8817 | 4 | — | 0120-giac-3.js |
| drawOlder | 8821 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8836 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8840 | 12 | — | 0120-giac-3.js |
| historyItem | 8853 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8916 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8942 | 16 | — | 0120-giac-3.js |
| oneItems | 8965 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8966 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8967 | 11 | — | 0120-giac-3.js |
| oneLines | 8978 | 14 | — | 0120-giac-3.js |
| edgeFade | 8994 | 6 | — | 0120-giac-3.js |
| fadeSel | 9004 | 1 | — | 0120-giac-3.js |
| fadesIn | 9005 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9018 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9030 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9061 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9113 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9114 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9122 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9157 | 1 | — | 0120-giac-3.js |
| historyMenu | 9158 | 93 | — | 0120-giac-3.js |
| functionOfX | 9254 | 8 | — | 0120-giac-3.js |
| outerParens | 9263 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9282 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9341 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9351 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9361 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9374 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9379 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9391 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9393 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9406 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9409 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9429 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9435 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9436 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9443 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9473 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9474 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9478 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9496 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9614 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9661 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9852 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9914 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9949 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9970 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11084 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11098 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11101 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11107 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11108 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11125 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11129 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11130 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11142 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11152 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11214 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11254 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11387 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11429 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11436 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11437 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11449 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11450 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11451 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11452 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11458 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11484 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11498 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11505 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11521 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11589 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11631 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11640 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11649 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11658 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11668 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11684 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11692 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11698 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11714 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11719 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11731 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11732 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11734 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11737 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11743 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11756 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11757 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11759 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11766 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11784 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11795 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11800 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11814 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11830 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11837 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11845 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11846 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11895 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11897 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11944 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11962 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11970 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11991 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11992 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 12005 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12021 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12055 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12069 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12076 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12077 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12089 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12094 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12255 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12265 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12283 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12292 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12313 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12319 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12340 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12346 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12356 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12371 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12403 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12408 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12447 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12477 | 4 | — | 0150-a-line-of-the.js |
| layers | 12481 | 17 | — | 0150-a-line-of-the.js |
| panel | 12500 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12545 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12620 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12628 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12645 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12696 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12726 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12753 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12758 | 14 | — | 0160-examples.js |
| runStarter | 12772 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12782 | 1 | — | 0160-examples.js |
| useExample | 12924 | 4 | — | 0160-examples.js |
| openExamples | 12928 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12964 | 8 | — | 0170-catalogs.js |
| readCatalog | 12972 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13026 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13034 | 7 | — | 0170-catalogs.js |
| catName | 13082 | 1 | — | 0170-catalogs.js |
| openCatalog | 13244 | 68 | — | 0170-catalogs.js |
| localName | 13317 | 8 | — | 0170-catalogs.js |
| catalogRow | 13325 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13365 | 6 | — | 0170-catalogs.js |
| argSep | 13373 | 1 | — | 0170-catalogs.js |
| syntaxText | 13374 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13385 | 4 | — | 0170-catalogs.js |
| useItem | 13389 | 5 | — | 0170-catalogs.js |
| unitText | 13432 | 5 | — | 0170-catalogs.js |
| loadSugData | 13437 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13444 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13472 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13488 | 15 | — | 0170-catalogs.js |
| unitsIn | 13505 | 14 | — | 0170-catalogs.js |
| unitNote | 13519 | 1 | — | 0170-catalogs.js |
| conversionChips | 13549 | 13 | — | 0170-catalogs.js |
| nameChips | 13564 | 40 | — | 0170-catalogs.js |
| unitCategory | 13605 | 4 | — | 0170-catalogs.js |
| showSuggest | 13609 | 11 | — | 0170-catalogs.js |
| applySuggest | 13621 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13648 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13690 | 62 | — | 0170-catalogs.js |
| argContext | 13758 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13776 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13813 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13845 | 1 | — | 0180-plot.js |
| topParts | 13847 | 12 | — | 0180-plot.js |
| topEquals | 13860 | 9 | — | 0180-plot.js |
| polarText | 13870 | 1 | — | 0180-plot.js |
| lineItems | 13872 | 28 | — | 0180-plot.js |
| equal2dKey | 13904 | 1 | — | 0180-plot.js |
| equal2dFor | 13905 | 9 | — | 0180-plot.js |
| plotItems | 13914 | 7 | — | 0180-plot.js |
| itemDefines | 13924 | 1 | — | 0180-plot.js |
| boxKind | 13939 | 1 | — | 0180-plot.js |
| tRange | 13941 | 1 | — | 0180-plot.js |
| sampleCurve | 13943 | 28 | — | 0180-plot.js |
| marchCells | 13973 | 48 | — | 0180-plot.js |
| gridAxis | 14021 | 1 | — | 0180-plot.js |
| computeImplicit | 14023 | 50 | — | 0180-plot.js |
| implicitWindow | 14074 | 8 | — | 0180-plot.js |
| shownExpr | 14085 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14097 | 1 | — | 0190-sliders.js |
| fkLetters | 14100 | 4 | — | 0190-sliders.js |
| sliderLetters | 14104 | 10 | — | 0190-sliders.js |
| withSliders | 14115 | 4 | — | 0190-sliders.js |
| sliderOf | 14122 | 9 | — | 0190-sliders.js |
| sliderSet | 14131 | 5 | — | 0190-sliders.js |
| sliderValues | 14136 | 5 | — | 0190-sliders.js |
| sliderShown | 14141 | 1 | — | 0190-sliders.js |
| sliderBox | 14144 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14272 | 22 | — | 0190-sliders.js |
| sliderGif | 14296 | 39 | — | 0190-sliders.js |
| frameWithBand | 14336 | 12 | — | 0190-sliders.js |
| closedCurve | 14350 | 6 | — | 0190-sliders.js |
| selfCrossings | 14362 | 35 | — | 0190-sliders.js |
| crossesItself | 14397 | 40 | — | 0190-sliders.js |
| polarCover | 14446 | 42 | — | 0190-sliders.js |
| overlapShare | 14488 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14528 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14559 | 1 | — | 0190-sliders.js |
| curveValue | 14560 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14581 | 23 | — | 0190-sliders.js |
| computeCurves | 14604 | 12 | — | 0190-sliders.js |
| curvesBox | 14617 | 8 | — | 0190-sliders.js |
| drawCurves | 14625 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14645 | 10 | — | 0190-sliders.js |
| openPlot | 14655 | 213 | — | 0190-sliders.js |
| openPlotWith | 14876 | 30 | — | 0190-sliders.js |
| askEngine | 14911 | 4 | — | 0190-sliders.js |
| askNumber | 14920 | 4 | — | 0190-sliders.js |
| askText | 14926 | 1 | — | 0190-sliders.js |
| withoutC | 14930 | 8 | — | 0190-sliders.js |
| applyPending | 14939 | 45 | — | 0190-sliders.js |
| compute | 14984 | 98 | — | 0190-sliders.js |
| autoView | 15082 | 50 | — | 0190-sliders.js |
| ctlRoom | 15133 | 4 | — | 0190-sliders.js |
| withoutRoom | 15138 | 5 | — | 0190-sliders.js |
| gifRoom | 15144 | 5 | — | 0190-sliders.js |
| niceStep | 15149 | 6 | — | 0190-sliders.js |
| fmt | 15156 | 7 | — | 0190-sliders.js |
| gridValues | 15165 | 8 | — | 0190-sliders.js |
| viewOk | 15174 | 4 | — | 0190-sliders.js |
| draw | 15178 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15289 | 27 | — | 0190-sliders.js |
| shortValue | 15318 | 10 | — | 0190-sliders.js |
| zoom | 15328 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15359 | 134 | — | 0190-sliders.js |
| showPoint | 15493 | 22 | — | 0190-sliders.js |
| setItems | 15516 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15548 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15596 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15597 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15602 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15618 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15622 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15623 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15638 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15667 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15677 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15702 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15763 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15768 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15769 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15771 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15775 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15786 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15797 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15807 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15833 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15851 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15875 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15887 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15896 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15899 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15901 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15909 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15929 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15952 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15960 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15962 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15976 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16002 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16004 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16010 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16025 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16033 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16035 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16055 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16078 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16084 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16091 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16113 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16144 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16150 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16160 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16192 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16212 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16214 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16224 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16242 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16250 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16257 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16274 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16286 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16299 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16301 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16306 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16312 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16313 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16315 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16316 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16323 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16333 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16341 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16393 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16398 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16406 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16421 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16453 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16522 | 65 | — | 0230-area.js |
| syncAreaBox | 16588 | 8 | — | 0230-area.js |
| setAreaOpen | 16598 | 11 | — | 0230-area.js |
| revToggled | 16611 | 11 | — | 0230-area.js |
| revFailed | 16630 | 6 | — | 0230-area.js |
| revLit | 16636 | 1 | — | 0230-area.js |
| revTo3d | 16637 | 25 | — | 0230-area.js |
| revHint | 16664 | 13 | — | 0230-area.js |
| revReady | 16679 | 7 | — | 0230-area.js |
| buildShapes | 16690 | 27 | — | 0230-area.js |
| buildShapes2d | 16717 | 1 | — | 0230-area.js |
| drawShape2d | 16720 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16732 | 23 | — | 0230-area.js |
| areaG | 16755 | 1 | — | 0230-area.js |
| areaTyped | 16759 | 1 | — | 0230-area.js |
| areaPairChanged | 16760 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16832 | 16 | — | 0230-area.js |
| findCrossings | 16852 | 44 | — | 0230-area.js |
| crossingsOver | 16899 | 12 | — | 0230-area.js |
| niceNumber | 16913 | 14 | — | 0230-area.js |
| short | 16927 | 1 | — | 0230-area.js |
| splitRoots | 16929 | 8 | — | 0230-area.js |
| computeArea | 16940 | 12 | — | 0230-area.js |
| areaNotDrawn | 16953 | 10 | — | 0230-area.js |
| areaKey | 16964 | 4 | — | 0230-area.js |
| showAreaMode | 16968 | 7 | — | 0230-area.js |
| setAreaMode | 16975 | 11 | — | 0230-area.js |
| revealArea | 16987 | 9 | — | 0230-area.js |
| computeAreaOnly | 16997 | 95 | — | 0230-area.js |
| seriesY | 17094 | 11 | — | 0230-area.js |
| drawArea | 17105 | 88 | — | 0230-area.js |
| fmtK | 17194 | 5 | — | 0230-area.js |
| revState | 17200 | 4 | — | 0230-area.js |
| revUndoable | 17204 | 12 | — | 0230-area.js |
| revRestore | 17216 | 7 | — | 0230-area.js |
| revOpen | 17224 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17243 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17244 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17246 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17251 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17263 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17266 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17279 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17294 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17343 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17350 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17357 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17368 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17391 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17412 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17426 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17436 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17440 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17495 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17497 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17643 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17670 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17761 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17907 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17939 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17952 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17968 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17969 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17971 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17983 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17996 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18003 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18007 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18018 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18224 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18241 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18407 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18425 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18428 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18452 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18472 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18479 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18504 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18517 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18583 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18696 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18731 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18744 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18774 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18796 | 1 | — | 0260-volume.js |
| shapeTo3d | 18798 | 7 | — | 0260-volume.js |
| buildVolume3d | 18805 | 146 | — | 0260-volume.js |
| volumeAuto | 18953 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18965 | 7 | — | 0260-volume.js |
| drawSphere | 18974 | 26 | — | 0260-volume.js |
| clearVolume | 19001 | 8 | — | 0260-volume.js |
| setVolumeShade | 19011 | 15 | — | 0260-volume.js |
| solidNow | 19034 | 7 | — | 0260-volume.js |
| showSolidValues | 19041 | 17 | — | 0260-volume.js |
| solidRefresh | 19059 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19064 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19071 | 30 | — | 0260-volume.js |
| volumeSetup | 19102 | 10 | — | 0260-volume.js |
| realRegion | 19122 | 10 | — | 0260-volume.js |
| findRealRegion | 19132 | 58 | — | 0260-volume.js |
| signChanges | 19191 | 9 | — | 0260-volume.js |
| polar | 19200 | 1 | — | 0260-volume.js |
| regionExpr | 19203 | 6 | — | 0260-volume.js |
| regionNumeric | 19211 | 10 | — | 0260-volume.js |
| regionDigits | 19222 | 1 | — | 0260-volume.js |
| regionExact | 19228 | 1 | — | 0260-volume.js |
| regionIntegral | 19231 | 8 | — | 0260-volume.js |
| aboutValue | 19240 | 1 | — | 0260-volume.js |
| computeVolume | 19243 | 32 | — | 0260-volume.js |
| encOffer | 19278 | 9 | — | 0260-volume.js |
| computeSurface | 19289 | 71 | — | 0260-volume.js |
| encD | 19383 | 1 | — | 0260-volume.js |
| encGrid | 19385 | 5 | — | 0260-volume.js |
| encParts | 19391 | 22 | — | 0260-volume.js |
| encEdge | 19415 | 14 | — | 0260-volume.js |
| nearSimples | 19430 | 12 | — | 0260-volume.js |
| nearSimple | 19442 | 1 | — | 0260-volume.js |
| shiftSq | 19444 | 1 | — | 0260-volume.js |
| encValues | 19446 | 1 | — | 0260-volume.js |
| encRound | 19448 | 39 | — | 0260-volume.js |
| encRect | 19489 | 33 | — | 0260-volume.js |
| encSum | 19524 | 28 | — | 0260-volume.js |
| encNumeric | 19554 | 6 | — | 0260-volume.js |
| encText | 19561 | 12 | — | 0260-volume.js |
| encExpr | 19575 | 13 | — | 0260-volume.js |
| encIntegral | 19590 | 20 | — | 0260-volume.js |
| encRegion | 19613 | 34 | — | 0260-volume.js |
| computeEnclosed | 19648 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19738 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19739 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19752 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19764 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19785 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19787 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19887 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19960 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19977 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19977 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19979 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19987 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20002 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20010 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20016 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20051 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20061 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20073 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20157 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20163 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20172 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20251 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20253 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20262 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20287 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20318 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20384 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20404 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20417 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20428 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20429 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20435 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20493 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20494 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20494 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20495 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20496 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20497 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20498 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20535 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20549 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20550 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20556 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20580 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20589 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20624 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20631 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20634 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20641 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20659 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20666 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20694 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20701 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20706 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20707 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20897 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20910 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20960 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20968 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20984 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21018 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21036 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21037 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21044 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21050 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21062 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21067 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21082 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21101 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21122 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21172 | 10 | — | 0290-3d-plot-1.js |
| labText | 21183 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21186 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21187 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21198 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21213 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21218 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21237 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21252 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21281 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21283 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21285 | 1 | — | 0290-3d-plot-1.js |
| digits | 21287 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21297 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21301 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21308 | 29 | — | 0290-3d-plot-1.js |
| digText | 21338 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21347 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21349 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21351 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21355 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21367 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21447 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21456 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21472 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21479 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21652 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21679 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21708 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21729 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21741 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21754 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21767 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21825 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21828 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21857 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21935 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21966 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22007 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22052 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22059 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22065 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22074 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22079 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22085 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22086 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22087 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22091 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22092 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22093 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22101 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22153 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22177 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22234 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22264 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22297 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22321 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22328 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22387 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22394 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22605 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22624 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22667 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22670 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22671 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22673 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22677 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22683 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22798 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22847 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22867 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23002 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23015 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23072 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23193 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23358 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23401 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23602 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23623 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23625 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23636 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23655 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23686 | 1 | — | 0310-3d-plot-3.js |
| pp | 23688 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23691 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23698 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23708 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23715 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23753 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23793 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23801 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23808 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23838 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23840 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23847 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23864 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23878 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23953 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24068 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24138 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24167 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24220 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24245 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24304 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24316 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24568 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24572 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25359 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25372 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25393 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25424 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25644 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25645 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25647 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25656 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25657 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25659 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25662 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25663 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25669 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25680 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25681 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25694 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25727 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25741 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25761 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25784 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25808 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25828 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25845 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25850 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25856 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25870 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25871 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25888 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25914 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25925 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25949 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25962 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25989 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26532 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26538 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26542 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26543 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26544 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26550 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26569 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26627 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26631 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26637 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26645 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26658 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26863 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26920 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26923 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26926 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26927 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26928 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26954 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26961 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26973 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26982 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27002 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27025 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27031 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27035 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27054 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27092 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27136 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27170 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27172 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27173 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27179 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27181 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27193 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27206 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27218 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27229 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27248 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27261 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27283 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27290 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27302 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27307 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27352 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27380 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27395 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27443 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27691 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27716 | 14 | — | 0380-user-definitions.js |
| noteNames | 27731 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27750 | 8 | — | 0380-user-definitions.js |
| noArgument | 27759 | 1 | — | 0380-user-definitions.js |
| savedForm | 27761 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27766 | 30 | — | 0380-user-definitions.js |
| renameDef | 27800 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27811 | 5 | — | 0380-user-definitions.js |
| defsNow | 27817 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27823 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27839 | 1 | — | 0380-user-definitions.js |
| openDefs | 27840 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27995 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28003 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28022 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28050 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28060 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28061 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28070 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28081 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28091 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28135 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28156 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28168 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28181 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28194 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28195 | 28 | — | 0400-history-search-selection.js |
| selKey | 28228 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28229 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28253 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28278 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28286 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28315 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28323 | 12 | — | 0400-history-search-selection.js |
| selMore | 28335 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28408 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28413 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28425 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28426 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28442 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28451 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28481 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28495 | 7 | — | 0410-memory-keys.js |
| showMemory | 28502 | 10 | — | 0410-memory-keys.js |
| memOp | 28518 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28537 | 1 | — | 0410-memory-keys.js |
| memRecall | 28546 | 3 | — | 0410-memory-keys.js |
| memAdd | 28551 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28621 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28635 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28652 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28657 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28674 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28684 | 5 | — | 0420-what-is-new.js |
| CARDS | 28691 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28699 | 5 | — | 0420-what-is-new.js |
| closeNews | 28706 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28707 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28751 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28774 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28775 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28778 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28789 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28791 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28820 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28830 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28835 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28844 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28894 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28896 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28912 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28922 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28932 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28940 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28942 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28963 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28985 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29003 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29012 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29029 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29032 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29038 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29047 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29057 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29068 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29093 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29097 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29104 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29125 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29126 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29140 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29146 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29152 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29167 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29271 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29278 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29306 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29312 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29321 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29328 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29335 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29337 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29343 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29348 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29353 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29354 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29355 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29364 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29369 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29380 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29387 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29411 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29414 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29431 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29462 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29469 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29472 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29475 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29479 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29490 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29509 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29731 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29748 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29750 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29758 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29762 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29769 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29778 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29785 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29792 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29815 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29816 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29820 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29832 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29846 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29908 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29941 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30028 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30041 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30078 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30080 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30082 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30085 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30092 | 1 | — | 0440-everyday-calculations.js |
| grown | 30095 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30097 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30176 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30178 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30217 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30224 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30226 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30227 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30229 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30229 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30231 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30233 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30236 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30240 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30240 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30242 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30243 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30244 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30246 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30248 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30261 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30265 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30266 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30270 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30329 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30339 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30349 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30447 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30521 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30570 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30647 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30691 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30701 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30761 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30768 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30770 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30790 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30791 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30792 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30794 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30797 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30798 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30844 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30859 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30863 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30869 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30875 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30922 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30938 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30940 | 5 | — | 0460-statistics-1.js |
| statNum | 30946 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30961 | 5 | — | 0460-statistics-1.js |
| statVal | 30970 | 4 | — | 0460-statistics-1.js |
| statPlain | 30982 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30993 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31005 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31017 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31030 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31037 | 4 | — | 0460-statistics-1.js |
| statMedian | 31047 | 1 | — | 0460-statistics-1.js |
| statSum | 31051 | 5 | — | 0460-statistics-1.js |
| statOne | 31057 | 17 | — | 0460-statistics-1.js |
| allSame | 31077 | 1 | — | 0460-statistics-1.js |
| statLine | 31080 | 17 | — | 0460-statistics-1.js |
| statR2 | 31099 | 10 | — | 0460-statistics-1.js |
| statModels | 31110 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31230 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31244 | 1 | — | 0460-statistics-1.js |
| notePut | 31245 | 1 | — | 0460-statistics-1.js |
| noteSum | 31246 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31247 | 21 | — | 0460-statistics-1.js |
| slipKey | 31296 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31298 | 155 | — | 0460-statistics-1.js |
| importDecode | 31468 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31486 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31507 | 7 | — | 0460-statistics-1.js |
| importParse | 31515 | 33 | — | 0460-statistics-1.js |
| importFailText | 31548 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31561 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31576 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31652 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31676 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31682 | 2 | — | 0460-statistics-1.js |
| noteWord | 31686 | 1 | — | 0460-statistics-1.js |
| noteUses | 31688 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31702 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32391 | 9 | — | 0470-statistics-2.js |
| DISTS | 32401 | 7 | — | 0470-statistics-2.js |
| distCheck | 32410 | 7 | — | 0470-statistics-2.js |
| distPdf | 32418 | 14 | — | 0470-statistics-2.js |
| distMoments | 32453 | 7 | — | 0470-statistics-2.js |
| distRange | 32460 | 8 | — | 0470-statistics-2.js |
| distExpr | 32474 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32491 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32534 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32562 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32578 | 8 | — | 0470-statistics-2.js |
| tickNum | 32586 | 1 | — | 0470-statistics-2.js |
| binStep | 32590 | 10 | — | 0470-statistics-2.js |
| statPoly | 32601 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32622 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32624 | 1 | — | 0470-statistics-2.js |
| statsNow | 32630 | 1 | — | 0470-statistics-2.js |
| statsWith | 32637 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32649 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32672 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32686 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33437 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33443 | 5 | — | 0470-statistics-2.js |
| unitKind | 33458 | 1 | — | 0470-statistics-2.js |
| convUnits | 33461 | 1 | — | 0470-statistics-2.js |
| unitShort | 33463 | 1 | — | 0470-statistics-2.js |
| unitName | 33465 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33467 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33468 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33470 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33472 | 4 | — | 0470-statistics-2.js |
| plainText | 33482 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33484 | 6 | — | 0470-statistics-2.js |
| currencySign | 33491 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33498 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33500 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33503 | 1 | — | 0470-statistics-2.js |
| unitParts | 33505 | 12 | — | 0470-statistics-2.js |
| unitWords | 33518 | 1 | — | 0470-statistics-2.js |
| unitFind | 33520 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33542 | 33 | — | 0470-statistics-2.js |
| openConverter | 33577 | 5 | — | 0470-statistics-2.js |
| convertPane | 33589 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33596 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34057 | 1 | — | 0480-tools-1.js |
| toolMatches | 34058 | 6 | — | 0480-tools-1.js |
| toolTexts | 34069 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34082 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34091 | 4 | — | 0480-tools-1.js |
| toolMoment | 34100 | 1 | — | 0480-tools-1.js |
| toolCopy | 34101 | 1 | — | 0480-tools-1.js |
| toolKeep | 34102 | 1 | — | 0480-tools-1.js |
| toolMemo | 34104 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34105 | 1 | — | 0480-tools-1.js |
| itApi | 34106 | 8 | — | 0480-tools-1.js |
| loadCAD | 34115 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34121 | 4 | — | 0480-tools-1.js |
| cadApi | 34125 | 12 | — | 0480-tools-1.js |
| openCAD | 34137 | 4 | — | 0480-tools-1.js |
| pickCad | 34143 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34168 | 8 | — | 0480-tools-1.js |
| cadArrived | 34176 | 26 | — | 0480-tools-1.js |
| loadAR | 34203 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34206 | 4 | — | 0480-tools-1.js |
| arApi | 34212 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34219 | 3 | — | 0480-tools-1.js |
| loadTech | 34225 | 4 | — | 0480-tools-1.js |
| jsonOf | 34229 | 1 | — | 0480-tools-1.js |
| techApi | 34230 | 23 | — | 0480-tools-1.js |
| openTech | 34253 | 3 | — | 0480-tools-1.js |
| openToolLine | 34257 | 1 | — | 0480-tools-1.js |
| itKindOf | 34262 | 17 | — | 0480-tools-1.js |
| itWork | 34279 | 4 | — | 0480-tools-1.js |
| itPreview | 34284 | 8 | — | 0480-tools-1.js |
| itCommit | 34293 | 13 | — | 0480-tools-1.js |
| updateItBand | 34309 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34325 | 3 | — | 0480-tools-1.js |
| useTool | 34328 | 11 | — | 0480-tools-1.js |
| toolRow | 34339 | 5 | — | 0480-tools-1.js |
| openTools | 34344 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34410 | 2 | — | 0480-tools-1.js |
| PV | 34413 | 23 | — | 0480-tools-1.js |
| PHYS | 34438 | 146 | — | 0480-tools-1.js |
| sigDigits | 34585 | 8 | — | 0480-tools-1.js |
| sigRound | 34597 | 16 | — | 0480-tools-1.js |
| unitShow | 34614 | 1 | — | 0480-tools-1.js |
| supNum | 34615 | 1 | — | 0480-tools-1.js |
| unitDim | 34618 | 8 | — | 0480-tools-1.js |
| closedExpr | 34629 | 1 | — | 0480-tools-1.js |
| physValue | 34630 | 16 | — | 0480-tools-1.js |
| physParse | 34647 | 6 | — | 0480-tools-1.js |
| physAsk | 34666 | 1 | — | 0480-tools-1.js |
| physGate | 34668 | 21 | — | 0480-tools-1.js |
| physSolve | 34689 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34741 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34938 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34939 | 1 | — | 0480-tools-1.js |
| prRng | 34942 | 5 | — | 0480-tools-1.js |
| prGcd | 34947 | 1 | — | 0480-tools-1.js |
| prQ | 34948 | 1 | — | 0480-tools-1.js |
| prQtext | 34949 | 1 | — | 0480-tools-1.js |
| prPoly | 34952 | 9 | — | 0480-tools-1.js |
| prMake | 34962 | 75 | — | 0480-tools-1.js |
| prSteps | 35038 | 1 | — | 0480-tools-1.js |
| prAsk | 35039 | 6 | — | 0480-tools-1.js |
| prAnswer | 35046 | 8 | — | 0480-tools-1.js |
| prParts | 35055 | 7 | — | 0480-tools-1.js |
| prJudge | 35063 | 23 | — | 0480-tools-1.js |
| prHint | 35087 | 11 | — | 0480-tools-1.js |
| prRedo | 35098 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35099 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35100 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35104 | 2 | — | 0480-tools-1.js |
| prIsIT | 35106 | 1 | — | 0480-tools-1.js |
| prSub | 35107 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35108 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35109 | 76 | — | 0480-tools-1.js |
| prAskIT | 35185 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35211 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35223 | 18 | — | 0480-tools-1.js |
| prHintIT | 35242 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35270 | 32 | — | 0480-tools-1.js |
| itGoName | 35418 | 6 | — | 0490-tools-2.js |
| itGo | 35424 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35429 | 23 | — | 0490-tools-2.js |
| openITIndex | 35452 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35466 | 13 | — | 0490-tools-2.js |
| prPrint | 35479 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35489 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35599 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35683 | 1 | — | 0490-tools-2.js |
| cardOf | 35692 | 1 | — | 0490-tools-2.js |
| levelName | 35693 | 1 | — | 0490-tools-2.js |
| openLearn | 35694 | 30 | — | 0490-tools-2.js |
| cardGraph | 35725 | 37 | — | 0490-tools-2.js |
| cardExample | 35766 | 18 | — | 0490-tools-2.js |
| cardSection | 35784 | 1 | — | 0490-tools-2.js |
| symLearned | 35801 | 1 | — | 0490-tools-2.js |
| symDictInto | 35802 | 25 | — | 0490-tools-2.js |
| symExample | 35831 | 7 | — | 0490-tools-2.js |
| symSlider | 35839 | 28 | — | 0490-tools-2.js |
| openSymCard | 35868 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35895 | 33 | — | 0490-tools-2.js |
| openCard | 35929 | 34 | — | 0490-tools-2.js |
| autoArgs | 35964 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35965 | 27 | — | 0490-tools-2.js |
| keyWhere | 35996 | 8 | — | 0490-tools-2.js |
| howShown | 36004 | 1 | — | 0490-tools-2.js |
| howGo | 36005 | 1 | — | 0490-tools-2.js |
| howRow | 36006 | 9 | — | 0490-tools-2.js |
| cardForLine | 36016 | 24 | — | 0490-tools-2.js |
| cardKeys | 36041 | 1 | — | 0490-tools-2.js |
| cardHow | 36046 | 7 | — | 0490-tools-2.js |
| lsE | 36054 | 1 | — | 0490-tools-2.js |
| lsS | 36055 | 1 | — | 0490-tools-2.js |
| ownText | 36057 | 1 | — | 0490-tools-2.js |
| lessonFill | 36068 | 10 | — | 0490-tools-2.js |
| prHow | 36080 | 1 | — | 0490-tools-2.js |
| unitSheet | 36083 | 10 | — | 0490-tools-2.js |
| newestLine | 36096 | 1 | — | 0490-tools-2.js |
| openToolId | 36097 | 1 | — | 0490-tools-2.js |
| open3dTry | 36098 | 7 | — | 0490-tools-2.js |
| needLine | 36105 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36106 | 36 | — | 0490-tools-2.js |
| openAppCard | 36142 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36161 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36166 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36174 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36186 | 8 | — | 0500-lists.js |
| openLists | 36194 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36218 | 2 | — | 0510-result-actions.js |
| copyActs | 36220 | 1 | — | 0510-result-actions.js |
| valueSheet | 36221 | 6 | — | 0510-result-actions.js |
| resultSheet | 36235 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36248 | 7 | — | 0510-result-actions.js |
| keepResult | 36263 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36273 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36449 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36657 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36699 | 1 | — | 0520-settings.js |
| updateChips | 36700 | 12 | — | 0520-settings.js |
| fitBar | 36720 | 6 | — | 0520-settings.js |
| fitEntry | 36745 | 27 | — | 0520-settings.js |
| fieldInSight | 36774 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36784 | 10 | — | 0520-settings.js |
| precisionOther | 36795 | 6 | — | 0520-settings.js |
| cycle | 36801 | 7 | — | 0520-settings.js |
| quickNow | 36812 | 1 | — | 0520-settings.js |
| quickSheet | 36813 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36835 | 6 | — | 0520-settings.js |
| saveSettings | 36846 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36864 | 5 | — | 0530-about.js |
| shareApp | 36870 | 6 | — | 0530-about.js |
| sendFeedback | 36878 | 9 | — | 0530-about.js |
| openAbout | 36887 | 51 | — | 0530-about.js |
| loadLicenses | 36939 | 10 | — | 0530-about.js |
| openLicenses | 36949 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36978 | 1 | — | 0540-pro.js |
| proPrompt | 36984 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37021 | 5 | — | 0540-pro.js |
| openTerms | 37029 | 1 | — | 0540-pro.js |
| cautionLine | 37035 | 4 | — | 0540-pro.js |
| joinSentences | 37040 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37045 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37057 | 1 | — | 0540-pro.js |
| PRO_LINE | 37059 | 24 | — | 0540-pro.js |
| PRO_INFO | 37084 | 32 | — | 0540-pro.js |
| proFeatures | 37120 | 7 | — | 0540-pro.js |
| proIco | 37150 | 6 | — | 0540-pro.js |
| freeFeatures | 37157 | 6 | — | 0540-pro.js |
| openPro | 37163 | 7 | — | 0540-pro.js |
| proStrip | 37174 | 18 | — | 0540-pro.js |
| fillPro | 37192 | 78 | — | 0540-pro.js |
| buyPro | 37270 | 4 | — | 0540-pro.js |
| restorePro | 37274 | 5 | — | 0540-pro.js |
| proChanged | 37280 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37296 | 30 | — | 0550-export.js |
| plainNumber | 37331 | 4 | — | 0550-export.js |
| clearHistImport | 37343 | 4 | histImport | 0550-export.js |
| importHistory | 37347 | 6 | histImport | 0550-export.js |
| csvContext | 37368 | 6 | — | 0550-export.js |
| readContext | 37374 | 13 | — | 0550-export.js |
| mapSnapshot | 37387 | 1 | — | 0550-export.js |
| fitFormOk | 37392 | 1 | — | 0550-export.js |
| histArith | 37393 | 1 | — | 0550-export.js |
| histValueOk | 37394 | 1 | — | 0550-export.js |
| saysExact | 37397 | 1 | — | 0550-export.js |
| keptValueOk | 37398 | 1 | — | 0550-export.js |
| histDec | 37406 | 1 | — | 0550-export.js |
| histKindCell | 37414 | 1 | — | 0550-export.js |
| histValueCell | 37422 | 1 | — | 0550-export.js |
| histSolFits | 37425 | 9 | — | 0550-export.js |
| histValueFits | 37437 | 21 | — | 0550-export.js |
| histToolFromFile | 37462 | 15 | — | 0550-export.js |
| exprForm | 37481 | 1 | — | 0550-export.js |
| histKeyExpr | 37482 | 1 | — | 0550-export.js |
| histFromComma | 37484 | 7 | — | 0550-export.js |
| histFromFile | 37495 | 6 | — | 0550-export.js |
| histExprFromFile | 37504 | 4 | — | 0550-export.js |
| histMinute | 37510 | 1 | — | 0550-export.js |
| histFileSame | 37523 | 23 | — | 0550-export.js |
| histAnswerKey | 37549 | 6 | — | 0550-export.js |
| histSameLine | 37558 | 2 | — | 0550-export.js |
| renumberRead | 37564 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37579 | 6 | — | 0550-export.js |
| parseHistoryFile | 37586 | 94 | — | 0550-export.js |
| histCsvKey | 37705 | 1 | — | 0550-export.js |
| readHistoryFile | 37714 | 85 | histPinned | 0550-export.js |
| historyFileText | 37803 | 1 | — | 0550-export.js |
| exportHistory | 37806 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37830 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37835 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37843 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37853 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37859 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37868 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37886 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37916 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37939 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 37951 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37962 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38000 | 7 | — | 0570-back-pause.js |
| resetKeys | 38011 | 5 | — | 0570-back-pause.js |
| resetSheet | 38016 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38041 | 12 | — | 0570-back-pause.js |
| undoReady | 38055 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38059 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38061 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38064 | 7 | — | 0570-back-pause.js |
| resetAll | 38071 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38101 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38110 | 23 | — | 0570-back-pause.js |
| defsOf | 38133 | 1 | — | 0570-back-pause.js |
| namesGone | 38135 | 10 | — | 0570-back-pause.js |
| putBackLater | 38148 | 7 | — | 0570-back-pause.js |
| lostSheet | 38157 | 10 | — | 0570-back-pause.js |
| resetUndo | 38167 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38228 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38237 | 4 | — | 0570-back-pause.js |
| plainObj | 38241 | 1 | — | 0570-back-pause.js |
| keptInner | 38243 | 1 | — | 0570-back-pause.js |
| nameOk | 38245 | 1 | — | 0570-back-pause.js |
| textOk | 38246 | 1 | — | 0570-back-pause.js |
| defVarOk | 38247 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38248 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38251 | 2 | — | 0570-back-pause.js |
| backupValue | 38254 | 57 | — | 0570-back-pause.js |
| backupCheck | 38314 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38363 | 4 | — | 0570-back-pause.js |
| utf8Size | 38388 | 10 | — | 0570-back-pause.js |
| megabytes | 38398 | 1 | — | 0570-back-pause.js |
| groupedInt | 38399 | 1 | — | 0570-back-pause.js |
| backupOver | 38401 | 35 | — | 0570-back-pause.js |
| backupData | 38437 | 24 | — | 0570-back-pause.js |
| backupExport | 38461 | 31 | — | 0570-back-pause.js |
| backupSaved | 38493 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38507 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38525 | 13 | — | 0570-back-pause.js |
| backupArrived | 38539 | 7 | — | 0570-back-pause.js |
| backupSheet | 38547 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38577 | 1 | — | 0570-back-pause.js |
| defineEach | 38579 | 13 | — | 0570-back-pause.js |
| backupApply | 38592 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38643 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38644 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38677 | 3 | — | 0580-boot.js |
| activeSkin | 38680 | 1 | — | 0580-boot.js |
| skinFace | 38682 | 6 | — | 0580-boot.js |
| openSettingAt | 38689 | 8 | — | 0580-boot.js |
| openThemes | 38698 | 5 | — | 0580-boot.js |
| closeSkinTip | 38708 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38709 | 21 | skinTip | 0580-boot.js |
| tellBars | 38733 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38743 | 7 | — | 0580-boot.js |
| addKeyHint | 38751 | 4 | — | 0580-boot.js |
| syncKeyHints | 38755 | 6 | — | 0580-boot.js |
| fitKeyHints | 38763 | 13 | — | 0580-boot.js |
| applyTheme | 38777 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38808 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38833 | 19 | — | 0580-boot.js |
| chooseLanguage | 38855 | 5 | — | 0580-boot.js |
| langAutoLabel | 38861 | 5 | — | 0580-boot.js |
| langAutoNote | 38866 | 1 | — | 0580-boot.js |
| setLanguage | 38867 | 25 | — | 0580-boot.js |
| boot | 38916 | 29 | — | 0580-boot.js |
| startupMark | 38950 | 8 | — | 0580-boot.js |
| startEngine | 38958 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
